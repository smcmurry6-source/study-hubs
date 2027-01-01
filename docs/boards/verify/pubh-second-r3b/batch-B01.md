# Batch B01

## Case set (the items below share this patient box)

**Patient:** Female, 34 years old
**Chief Complaint:** "I read that this new rinse cuts cavities by a quarter. Should I switch to it?" (news story read last week)
**Background and/or Patient History:**
- Generalized anxiety disorder
- Sertraline (Zoloft®) 100 mg daily; oral contraceptive
- Three new cavitated lesions restored in the past 18 months; brushes twice daily with a 1,450 ppm fluoride toothpaste
- No known drug allergies
- Graphic designer; drinks 3 or 4 sweetened iced coffees a day; does not smoke
**Current Findings:**
- BP 118/76, pulse 72
- Salivary flow reduced; patient reports a dry mouth since starting sertraline
- Two white spot lesions on the facial surfaces of teeth 5 and 12; no cavitation
- The news story describes a randomized, placebo-controlled trial in adults at high caries risk, 2 years long: 440 adults randomized; 40 who stopped using their rinse in the first month were left out of the analysis
- Results in the story: new cavitated lesions in 30 of 200 analyzed participants using the new rinse and 40 of 200 analyzed participants using a placebo rinse; risk ratio 0.75 (95% CI 0.49 to 1.15)
- The trial was funded by the rinse's manufacturer; the rinse costs about $25 a month

### R01

**Stem:** Using the counts for the analyzed participants, about how many adults like them would need to use the new rinse instead of the placebo rinse for 2 years for one more of them to avoid a new cavitated lesion?

A. 4
B. 5
C. 10
D. 20

**Keyed answer:** D

**Explanation:** The risk of a new lesion was 40/200 = 0.20 with placebo and 30/200 = 0.15 with the rinse, so the absolute risk reduction is 0.20 - 0.15 = 0.05, and the number needed to treat is 1/0.05 = 20 over the trial's 2 years. The most tempting wrong answer is 4, which divides 1 by the 25% relative reduction (1 - 0.75) instead of the absolute one.

**Why each option:**
- A: 4 is 1/0.25, the reciprocal of the relative risk reduction (1 - 0.75); the number needed to treat is the reciprocal of the absolute risk reduction.
- B: 5 is 1/0.20, the reciprocal of the placebo group's risk alone; the number needed to treat uses the difference between the two groups' risks.
- C: 10 is the difference in lesion counts (40 - 30); those counts must first become risks, 0.20 and 0.15, whose difference is 0.05.
- D: Correct. Absolute risk reduction = 0.20 - 0.15 = 0.05, and 1/0.05 = 20 adults treated for 2 years for one more to avoid a new lesion.

**Memory cue:** NNT = 1 / ARR, never 1 / RRR. A 25% relative cut of a 20% risk is only 5 points: 1/0.05 = 20, for the trial's 2 years.

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 2; phase plan

**Cited facts:**
- EBD-6 [verified]: Absolute risk reduction (ARR, the risk difference) = control event rate - experimental event rate; relative risk reduction (RRR) = 1 - RR (a RR of 0.75 is a 25% RRR). The same benefit can look large as an RRR and small as an ARR: a fall in risk from 4% to 3% is a 25% RRR but a 1 percentage point ARR. Number needed to treat (NNT) = 1/|ARR|, rounded up to the next whole number: the expected number of people who must receive the experimental rather than the comparator treatment over a given time for one more person to have (or avoid) the event. ARR 0.12 -> NNT 9; ARR 0.22 -> NNT 5. (Conditions: NNT is comparative (vs a specific comparator), time-bound, and depends on baseline risk: the same RRR gives a larger NNT in lower-risk patients. Cochrane prefers NNTB/NNTH over 'number needed to harm'.)
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 15: Interpreting results and drawing conclusions (15.4.1): "Clinicians may be more inclined to prescribe an intervention that reduces the relative risk of death by 25% than one that reduces the risk of death by 1 percentage point, although both presentations of the evidence may relate to the same benefit (i.e. a reduction in risk from 4% to 3%)."
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 15: Interpreting results and drawing conclusions (15.4.1): "For example, a risk ratio of 0.75 translates to a relative risk reduction of 25%"
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 15: Interpreting results and drawing conclusions (15.4.1): "The risk difference is often referred to as the absolute risk reduction (ARR) or absolute risk increase (ARI)"
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 15: Interpreting results and drawing conclusions (15.4.2): "The NNT is defined as the expected number of people who need to receive the experimental rather than the comparator intervention for one additional person to either incur or avoid an event (depending on the direction of the result) in a given time frame."
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 15: Interpreting results and drawing conclusions (15.4.4.1): "It is convention to round the NNT up to the nearest whole number. For example, if the risk difference is –0.12 the NNT is 9; if the risk difference is –0.22 the NNT is 5."
  - Cochrane Handbook for Systematic Reviews of Interventions, Chapter 10: Analysing data and undertaking meta-analyses (10.4.3): "reduces a 50% stroke rate by 10 percentage points to 40% (number needed to treat = 10), but a 20% stroke rate by 4 percentage points to 16% (number needed to treat = 25)."
- MEA-17 [verified]: Number needed to treat (NNT) = 1/ARR: the number of patients who must be treated to obtain one more good outcome (or prevent one more bad outcome) than with the control treatment, over the trial's time frame. Smaller is better; no effect makes it infinitely large; preventive treatments can be worthwhile with large NNTs (aspirin after myocardial infarction, NNT about 40). When the treatment increases the bad outcome, 1/risk difference is the number needed to harm (NNH); a lower NNH means a more harmful exposure. Bewick's example: ARR 0.171 gives NNT 1/0.171 = 5.8, about one extra success per six treated. (Conditions: NNT is tied to the follow-up period of the study (Monaghan: 20 treated to prevent one case within 4 years). Rounding NNT up to a whole patient is a common convention, not stated by these sources; don't key a rounding rule.)
  - Statistics review 11: Assessing risk (Number needed to treat): "It estimates the number of patients who would need to be treated in order to obtain one more success than that obtained with a control treatment."
  - Statistics review 11: Assessing risk (Number needed to treat): "This definition indicates its relationship with the ARR, of which it is the reciprocal."
  - Statistics review 11: Assessing risk (Number needed to treat): "In an intervention the NNT would be expected to be small; the smaller the NNT, the more successful the intervention."
  - Statistics review 11: Assessing risk (Number needed to treat): "For example, the NNT for use of aspirin to prevent death 5 weeks after myocardial infarction is quoted as 40, but it is still regarded a successful preventive measure."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Number needed to treat and number needed to harm): "The inverse of the rate difference or risk difference is known either as the number needed to treat or number needed to harm , depending on whether the exposure/intervention decreases or increases the risk of the outcome, respectively"
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Number needed to treat and number needed to harm): "In other words, 20 subjects need to be treated with dutasteride to prevent one additional case of prostate cancer within 4 years (study duration)."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Number needed to treat and number needed to harm): "a higher number needed to treat indicates that a treatment is less effective while a lower number needed to harm would be expected for more deleterious interventions and exposures"
  - Statistics review 11: Assessing risk (Number needed to treat): "For the data given in Table 3 the NNT value is 1/0.171 = 5.8"
- MEA-14 [verified]: The risk difference (excess risk, attributable risk in the absolute sense) is the risk in one group minus the risk in the other. In a trial it is the absolute risk reduction (ARR): risk in the control group minus risk in the treated group. The relative risk reduction (RRR) is 1 - RR (x 100%), i.e., (risk control - risk treated)/risk control; vaccine efficacy is the same calculation. Relative measures can make a small absolute benefit look large: risks of 0.05 vs 0.04 and 0.25 vs 0.20 both give a 20% RRR, but ARRs of 1 vs 5 percentage points, so studies should report absolute measures too. (Conditions: "Attributable risk" is used inconsistently (risk difference, attributable proportion among the exposed, or population attributable fraction): a stem should define it (MEA-15, MEA-16).)
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Absolute measures): "Absolute measures include the risk difference (the cumulative incidence in one group minus the cumulative incidence in the other group)"
  - Statistics review 11: Assessing risk (Risk difference): "Another useful measurement of success in a clinical trial is the difference between the proportion of adverse events in the control group and the intervention group. This difference is referred to as the absolute risk reduction (ARR)."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Relative risk): "the percent relative effect, or relative risk reduction , is equal to ((1 − relative risk) × 100)"
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 6: Measures of Public Health Impact (Vaccine efficacy): "In the first formula, the numerator (risk among unvaccinated - risk among vaccinated) is sometimes called the risk difference or excess risk."
  - Principles of Epidemiology in Public Health Practice, 3rd ed. Lesson 3: Measures of Risk, Section 6: Measures of Public Health Impact (Vaccine efficacy): "Alternatively, VE = 1 - RR = 1 - 0.28 = 72%"
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Relative versus absolute measures): "Importantly, a relative risk reduction of 20%, in and of itself, may just as well have been derived from a risk ratio of 0.64/0.80 ((1 − 0.64/0.80) × 100 = 20%) or, alternatively, a risk ratio of 0.04/0.05 ((1 − 0.04/0.05) × 100 = 20%)."
  - Foundational Statistical Principles in Medical Research: A Tutorial on Odds Ratios, Relative Risk, Absolute Risk, and Number Needed to Treat (Relative versus absolute measures): "relative measures of association have the potential to cause readers to overestimate the efficacy of an intervention"

### R02

**Stem:** What does the trial's reported 95% confidence interval for the risk ratio show?

A. It includes 1, so the reduction is not statistically significant at the 0.05 level
B. It is wider than 0.5, so the reduction is not statistically significant at the 0.05 level
C. Its point estimate of 0.75 makes the reduction statistically significant at the 0.05 level
D. It lies entirely above 0, so the reduction is statistically significant at the 0.05 level

**Keyed answer:** A

**Explanation:** For a ratio such as a risk ratio, the no-effect value is 1, and the interval of 0.49 to 1.15 contains it, so the result is not statistically significant at alpha 0.05. The most tempting wrong answer reads the interval against 0, which is the no-effect value only for a difference, not for a ratio.

**Why each option:**
- A: Correct. The no-effect value for a risk ratio is 1; an interval from 0.49 to 1.15 includes it, so the reduction is not statistically significant at the 0.05 level.
- B: Width reflects how precise the estimate is; significance depends on whether the interval contains the no-effect value of 1.
- C: A point estimate below 1 suggests a lower risk, but significance depends on whether the interval contains 1, and this one does.
- D: Zero is the no-effect value for a difference; for a ratio it is 1, and this interval (0.49 to 1.15) contains 1.

**Memory cue:** No-effect value: 1 for a ratio, 0 for a difference. Interval contains it = not significant at 0.05.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase plan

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

**Stem:** How should a reader judge the trial's handling of the 40 adults who stopped using their rinse in the first month?

A. It departs from intention-to-treat, which keeps every randomized adult in the group assigned
B. It breaks allocation concealment, so enrollment staff could have predicted assignments
C. It keeps the comparison unbiased and merely lowers the trial's power to find a difference
D. It is acceptable, because fewer than 10% of the 440 adults who were randomized were left out

**Keyed answer:** A

**Explanation:** All 440 adults were randomized, but 40 who stopped rinsing were dropped, so the analysis no longer includes every randomized participant in the group to which each was allocated. Analyzing everyone as randomized is what preserves randomization's benefit and avoids bias from non-random loss of participants. The most tempting wrong answer is that a loss under 10% is acceptable, but intention-to-treat has no such allowance: keeping only those who followed the protocol is a per-protocol analysis, at most a secondary one.

**Why each option:**
- A: Correct. Intention-to-treat analyzes every randomized participant in the group to which they were allocated, whatever they did afterwards, preserving the benefit of randomization.
- B: Allocation concealment hides the next assignment before a person is enrolled; these adults were dropped after randomization, which is a problem of analysis.
- C: Dropping participants after randomization can bias the comparison, because those left out may differ between groups; power is not the main problem.
- D: Excluding any randomized participants means the analysis is no longer strictly intention-to-treat; no share of losses makes it so.

**Memory cue:** Randomized = analyzed, in the arm assigned (intention-to-treat). Dropping the quitters is per-protocol, a secondary analysis at most.

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 2; phase plan

**Cited facts:**
- DSN-13 [verified]: Intention-to-treat (ITT) analysis includes every randomized participant, analyzed in the group to which they were allocated, whatever happened afterwards (non-adherence, crossover, withdrawal); it preserves the benefit of randomization and avoids bias from non-random loss of participants, and is the preferred primary analysis. A per-protocol (on-treatment) analysis keeps only participants who followed the protocol; because non-adherence can make ITT underestimate a treatment's potential benefit, per-protocol may be added as a secondary analysis. (Conditions: Excluding randomized participants (e.g. those who never took the first dose) means the analysis is no longer strictly ITT.)
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Box 6): "we should include all randomised participants in the analysis, all retained in the group to which they were allocated. Those two conditions define an “intention-to-treat” analysis"
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Item 16 explanation): "One widely recommended way to handle such issues is to analyse all participants according to their original group assignment, regardless of what subsequently occurred"
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Item 16 explanation): "This analysis is known as an “on-treatment” or “per protocol” analysis."
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Item 16 explanation): "Intention-to-treat analysis is generally favoured because it avoids bias associated with non-random loss of participants."
  - CONSORT 2010 explanation and elaboration: updated guidelines for reporting parallel group randomised trials (Item 16 explanation): "Non-compliance with assigned therapy may mean that the intention-to-treat analysis underestimates the potential benefit of the treatment"

### R04

**Stem:** The dentist restates the patient's question: in adults with dry mouth and recent caries, does adding the new rinse to a fluoride toothpaste lead to fewer new cavities than the toothpaste by itself? Which element of the restated question is the C of PICO?

A. Adding the new rinse
B. The fluoride toothpaste by itself
C. The placebo rinse in the trial
D. Fewer new cavities

**Keyed answer:** B

**Explanation:** In PICO, P is the patient or population, I the intervention, C the comparison and O the outcome. The restated question compares adding the rinse with a fluoride toothpaste by itself, so the toothpaste by itself is the comparison. The most tempting wrong answer is the placebo rinse, which was the trial's comparator, not the alternative named in the restated question.

**Why each option:**
- A: Adding the new rinse is what is being tested, the intervention (I), not the comparison.
- B: Correct. The question compares adding the rinse with the toothpaste by itself, so the toothpaste by itself is the comparison (C).
- C: The placebo rinse was the trial's comparator; the restated question names the toothpaste by itself as the comparison.
- D: Fewer new cavities is the result the question measures, the outcome (O), not the comparison.

**Memory cue:** PICO: Patient, Intervention, Comparison, Outcome. C is what the new option is weighed against in YOUR question.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 1; phase plan

**Cited facts:**
- EBD-3 [verified]: A focused clinical question is framed with PICO: Patient/Population, Intervention, Comparison, Outcome; variants add T (time frame, PICOT) or S (type of study, PICOS). Example: in an 11-year-old with palatally displaced maxillary canines (P), does extracting the primary canine (I), compared with watchful waiting (C), lead to canine eruption (O) after 4 years (T)? (Conditions: None.)
  - How to apply evidence-based principles in clinical dentistry (Formulation of well-structured clinical question): "The clinical question is structured in the form of Patient/population (P), Intervention (I), Comparison (C), Outcome (O), and Type of Studies (S) (PICOS)."
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Table 1): "Use PICOT: Population, Intervention, Comparison, Outcome and Time."
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Ask): "does the extraction of the deciduous canine, compared to no treatment or watchful waiting, result in successful eruption of canines after 4 years?"

### R05

**Stem:** Which approach to her decision best fits the ADA's definition of evidence-based dentistry?

A. Appraise the trial and combine it with her wishes and her insurance coverage
B. Start from the trial, using expertise and her wishes only to fill gaps
C. Appraise the trial and combine it with expertise, then apply it as written
D. Appraise the trial and combine it with expertise and her needs and wishes

**Keyed answer:** D

**Explanation:** The ADA defines evidence-based dentistry as the judicious integration of systematic assessments of clinically relevant evidence with the dentist's clinical expertise and the patient's treatment needs and preferences. None of the three stands in for the others. The most tempting wrong answer joins the trial to expertise and applies it as written, which drops her needs and preferences.

**Why each option:**
- A: Insurance coverage is not one of the three parts, and this choice leaves out the dentist's clinical expertise.
- B: The evidence does not outrank the other two; the ADA calls for integrating it with clinical expertise and the patient's needs and preferences.
- C: Applying the result as written leaves out her needs and preferences, which are one of the three parts of the definition.
- D: Correct. The ADA definition integrates an assessment of the relevant evidence with the dentist's expertise and the patient's needs and preferences.

**Memory cue:** EBD = three legs: best evidence + clinical expertise + patient needs and preferences (ADA). Any one alone is not EBD.

**Tags:** cc CC43; fk FK10; cognitive level 3; difficulty 1; phase plan

**Cited facts:**
- EBD-1 [verified]: ADA definition: evidence-based dentistry is an approach to oral health care that requires the judicious integration of systematic assessments of clinically relevant scientific evidence (relating to the patient's oral and medical condition and history) with the dentist's clinical expertise and the patient's treatment needs and preferences. Its three components: best available evidence, clinical expertise, and patient needs and preferences. It adapts evidence-based medicine, which Sackett defined as the conscientious, explicit and judicious use of current best evidence in decisions about individual patients. (Conditions: Exact ADA wording is on ada.org (Science & Research Institute page, viewed 2026-12-11). Sackett's definition is quoted via Durr-e-Sadaf 2019 (Sackett 1996's PMC copy is a scan the checker can't read).)
  - Evidence-Based Dental Research (Evidence-Based Dentistry): "The ADA defines the term evidence-based dentistry as an approach to oral health care that requires the judicious integration of systematic assessments of clinically relevant scientific evidence, relating to the patient's oral and medical condition and history, with the dentist's clinical expertise and the patient's treatment needs and preferences."
  - How to apply evidence-based principles in clinical dentistry (Introduction): "Best available evidence."
  - How to apply evidence-based principles in clinical dentistry (Introduction): "Patient’s needs and preferences"
  - How to apply evidence-based principles in clinical dentistry (Introduction): "It was originally defined by Sackett as the “conscientious, explicit, and judicious use of current best evidence in making decisions about the care of individual patients”."
- EBD-2 [verified]: The five steps of evidence-based practice: Ask a focused clinical question (PICO/PICOT); Acquire the best evidence (search); Appraise it for validity (risk of bias), size of effect and precision; Apply it to the patient together with clinical judgment and the patient's preferences and values; Assess (re-evaluate) your practice against the evidence. (Conditions: Some authors list six steps (adding 'determine the level of evidence that best answers the question'); the five-A sequence is the usual one.)
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Introduction): "the five steps of Evidence-based practice: Ask, Acquire, Appraise, Apply and Assess"
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Table 1): "APPRAISE evidence for its validity, magnitude of effect and precision"
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Table 1): "ASSESS actual practice against best evidence-based practice"
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Table 1): "Use X factor: best available evidence, clinical condition, patient’s preference and values and experience and clinical judgment of the health professional."

### R06

**Stem:** During a journal club reviewing a systematic review on dental sealants, a dentist works through the Appraise step of evidence-based practice. Each of the following belongs to that step EXCEPT one. Which is the EXCEPTION?

A. Judging the size of the effect on caries in the trials
B. Judging the change in caries rates in one's own patients
C. Judging the risk of bias within the trials that were pooled
D. Judging the precision of the pooled estimate of effect

**Keyed answer:** B

**Explanation:** Appraise examines the evidence itself for validity (risk of bias), size of effect and precision. Checking results in one's own patients belongs to the final step, Assess. The most tempting wrong pick is judging precision, which sits squarely within Appraise.

**Why each option:**
- A: This is appraisal: the size of the effect is judged in the Appraise step.
- B: Correct. Checking what happened in your own patients is the Assess step, which follows Apply and is not part of Appraise.
- C: This is appraisal: validity, including risk of bias, is judged in the Appraise step.
- D: This is appraisal: precision of the estimate is judged along with validity and effect size.

**Memory cue:** Appraise checks the paper (validity, effect size, precision); Assess checks YOUR practice against the evidence.

**Tags:** cc CC43; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- EBD-2 [verified]: The five steps of evidence-based practice: Ask a focused clinical question (PICO/PICOT); Acquire the best evidence (search); Appraise it for validity (risk of bias), size of effect and precision; Apply it to the patient together with clinical judgment and the patient's preferences and values; Assess (re-evaluate) your practice against the evidence. (Conditions: Some authors list six steps (adding 'determine the level of evidence that best answers the question'); the five-A sequence is the usual one.)
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Introduction): "the five steps of Evidence-based practice: Ask, Acquire, Appraise, Apply and Assess"
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Table 1): "APPRAISE evidence for its validity, magnitude of effect and precision"
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Table 1): "ASSESS actual practice against best evidence-based practice"
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Table 1): "Use X factor: best available evidence, clinical condition, patient’s preference and values and experience and clinical judgment of the health professional."

### R07

**Stem:** Two diagnostic assays for periodontitis each have an area under the receiver operating characteristic (ROC) curve of 0.84. In Nahm's account of ROC curves, which statement is NOT supported by that finding?

A. Both assays have equal global discrimination across cutoffs
B. Both assays discriminate better than chance would
C. Both assays have the same sensitivity at a given cutoff
D. Both assays fall short of perfect discrimination

**Keyed answer:** C

**Explanation:** AUC summarizes discrimination across all cutoffs, so equal AUCs do not mean equal sensitivity or specificity at any one cutoff; one assay may be more sensitive and the other more specific. An AUC of 0.84 is above the 0.5 of chance and below the 1.0 of a perfect test. The most tempting wrong pick is equal global discrimination, which is exactly what equal AUCs do show.

**Why each option:**
- A: Supported: the AUC is a global measure of discriminating power, and both assays have the same value.
- B: Supported: an AUC of 0.5 marks no discrimination, so 0.84 indicates performance above chance.
- C: Correct. This is not supported: AUC says nothing about sensitivity at a particular cutoff, and tests with similar AUCs can differ.
- D: Supported: a perfect test has an AUC of 1.0, which 0.84 does not reach.

**Memory cue:** Same AUC = same global score, NOT same sensitivity and specificity at a cutoff.

**Tags:** cc CC43; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- SCR-10 [verified]: The area under the ROC curve (AUC) is a global measure of a test's discriminating power, from 0.5 (no discrimination, the diagonal) to 1.0 (a perfect test). Of two tests, the one with the larger AUC discriminates better overall. Nahm's grading: 0.9 or more excellent, 0.8-0.9 good, 0.7-0.8 fair, 0.6-0.7 poor, 0.5-0.6 fail, with 0.8 or more generally acceptable. AUC says nothing about the sensitivity and specificity at any particular cutoff or about predictive values: two tests with similar AUCs can differ, one more sensitive and the other more specific. (Conditions: The verbal grades are one author's scale (Nahm, citing a reference); other scales differ, so name it or don't key the labels. Comparing AUCs needs a statistical test, not visual judgment.)
  - Measures of Diagnostic Accuracy: Basic Definitions (ROC curve): "A perfect diagnostic test has an AUC 1.0."
  - Measures of Diagnostic Accuracy: Basic Definitions (ROC curve): "whereas a nondiscriminating test has an area 0.5."
  - Measures of Diagnostic Accuracy: Basic Definitions (ROC curve): "AUC is a global measure of diagnostic accuracy. It tells us nothing about individual parameters, such as sensitivity and specificity."
  - Measures of Diagnostic Accuracy: Basic Definitions (ROC curve): "Out of two tests with identical or similar AUC, one can have significantly higher sensitivity, whereas the other significantly higher specificity."
  - Receiver operating characteristic curve: overview and practical use for clinicians (Table 4): "0.9 ≤ AUC 0.8 ≤ AUC < 0.9 0.7 ≤ AUC < 0.8 0.6 ≤ AUC < 0.7 0.5 ≤ AUC < 0.6 Interpretation Excellent Good Fair Poor Fail"
  - Receiver operating characteristic curve: overview and practical use for clinicians (The area under the curve): "when comparing the performance of two or more diagnostic tests, the ROC curve with the largest AUC is considered to have a better diagnostic performance"
  - Receiver operating characteristic curve: overview and practical use for clinicians (Table 4): "Generally, an AUC ≥ 0.8 is considered acceptable."
- SCR-9 [verified]: A receiver operating characteristic (ROC) curve plots, for every possible cutoff, sensitivity (true positive rate) on the y-axis against 1 - specificity (false positive rate) on the x-axis. The closer the curve comes to the upper-left corner (sensitivity 1, false positive rate 0), the better the test discriminates; a curve on the 45-degree diagonal is a test no better than chance (a coin toss). A stricter positivity criterion moves the operating point down and to the left. The method came from radar signal detection in World War II. (Conditions: Don't key specificity (rather than 1 - specificity) on the x-axis.)
  - Measures of Diagnostic Accuracy: Basic Definitions (ROC curve): "There is a pair of diagnostic sensitivity and specificity values for every individual cut-off. To construct a ROC graph, we plot these pairs of values on the graph with the 1-specificity on the x-axis and sensitivity on the y-axis"
  - Measures of Diagnostic Accuracy: Basic Definitions (ROC curve): "The closer the curve is located to upper-left hand corner and the larger the area under the curve, the better the test is at discriminating between diseased and non-diseased."
  - Receiver operating characteristic curve: overview and practical use for clinicians (The ROC curve): "The stricter the criteria for determining a positive result, the more points on the curve shift downward and to the left"
  - Receiver operating characteristic curve: overview and practical use for clinicians (The area under the curve): "a graph is drawn on the 45° diagonal (y = x) of the ROC curve (AUC = 0.5). Such a situation corresponds to determining the presence or absence of disease by an accidental method, such as a coin toss"
  - Receiver operating characteristic curve: overview and practical use for clinicians (The ROC curve): "The ROC curve was initially developed to determine between a signal (true positive result) and noise (false positive result) when analyzing signals on a radar screen during World War II."

### R08

**Stem:** A county reviews results from a randomized trial comparing community oral cancer screening with usual care. Each of the following findings in the screened group can arise from screening biases alone EXCEPT one. Which is the EXCEPTION?

A. A larger share of cancers diagnosed at an early stage
B. Longer average survival measured from the date of diagnosis
C. A greater number of slow-growing tumors being detected
D. Fewer deaths from oral cancer over the follow-up period

**Keyed answer:** D

**Explanation:** Lead-time bias, length bias and overdiagnosis can improve survival, stage and case counts without saving anyone. The reliable evidence is fewer deaths from the disease in the screened group of a randomized trial. The most tempting wrong pick is longer survival from diagnosis, which sounds like benefit but can arise from the earlier starting point alone.

**Why each option:**
- A: A shift to earlier stage cannot show benefit by itself, because finding disease earlier need not change when a person dies.
- B: Earlier detection starts the survival clock sooner, so survival can lengthen even if death comes at the same time (lead-time bias).
- C: Screening preferentially catches slow-growing disease (length bias), and some of it would never have caused harm (overdiagnosis).
- D: Correct. Fewer disease-specific deaths in the screened group of a randomized trial is the reliable test that screening saves lives.

**Memory cue:** Survival time lies (lead time, length, overdiagnosis); randomized-trial deaths tell the truth.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- BIA-12 [verified]: Screening biases make survival look better without saving lives. Lead-time bias: screening finds a disease earlier than symptoms would have, but earlier diagnosis doesn't change its course, so survival measured from diagnosis lengthens while the time of death is unchanged. Length (length-time) bias: screening preferentially detects slow-growing, less aggressive disease that is present longer before symptoms. Overdiagnosis, its extreme, finds disease that would never have caused harm. Because of these, survival and stage shift can't show benefit; a randomized trial showing fewer disease-specific deaths in the screened group is the reliable test. (Conditions: NCI (cancer.gov) on cancer screening; the same logic applies to any screening (e.g. oral cancer screening). The overdiagnosis percentages on the page are not keyed here.)
  - Cancer Screening Research: What Screening Statistics Mean (Lead-Time Bias in Cancer Screening): "Lead-time bias occurs when screening finds a cancer earlier than that cancer would have been diagnosed because of symptoms but the earlier diagnosis does nothing to change the course of the disease."
  - Cancer Screening Research: What Screening Statistics Mean (Length Bias and Overdiagnosis): "Length bias refers to the fact that screening is more likely to pick up slower-growing, less aggressive cancers, which can exist in the body longer than fast-growing cancers before symptoms develop."
  - Cancer Screening Research: What Screening Statistics Mean (Length Bias and Overdiagnosis): "The extreme example of length bias is overdiagnosis , in which a slow-growing cancer found by screening never would have caused harm or required treatment during a patient's lifetime."
  - Cancer Screening Research: What Screening Statistics Mean (How to Measure Lives Saved): "the only reliable way to know if a cancer screening test reduces deaths from cancer is through a randomized trial that shows a reduction in cancer deaths in people assigned to screening compared with people assigned to a control (usual care) group"

### R09

**Stem:** A 3-year trial of 12,000 adults finds that a new toothpaste costing four times as much as a standard one reduces new decayed or filled surfaces by 0.04 surfaces per person (95% CI 0.01 to 0.07; P = 0.01). A patient asks whether to switch. Which interpretation is best?

A. Doubtful, because P = 0.01 means a 1% chance that the paste has no effect
B. A strong effect, because a P value this small shows a large benefit
C. Clinically important, because so large a trial found a significant difference
D. Statistically significant, but a 0.04-surface benefit is too small to matter clinically

**Keyed answer:** D

**Explanation:** With 12,000 participants even a tiny difference reaches statistical significance; the effect size, 0.04 surfaces over 3 years with an upper confidence limit of 0.07, is what decides whether it matters to her. The tempting wrong answer reads P = 0.01 as a 1% chance that the paste does nothing, but the P value is calculated assuming no effect and says how often a difference this large would arise under that assumption.

**Why each option:**
- A: The P value is the probability of a difference at least this large if the paste had no effect, not the probability that it has no effect.
- B: A smaller P value does not mean a bigger effect; P gives neither the size nor the direction of a difference.
- C: Large samples make even clinically inconsequential differences reach significance; a significant result in a big trial says nothing about the size of the benefit.
- D: Correct. The result passes the significance test, but clinical significance rests on the size of the effect, and 0.04 surfaces over 3 years is too small to change practice.

**Memory cue:** P answers 'significant?'; the effect size and its CI answer 'does it matter?'

**Tags:** cc CC43; fk FK10; cognitive level 3; difficulty 2; phase plan

**Cited facts:**
- STA-13 [verified]: Statistical significance is not clinical significance. Statistical significance concerns the probability that a result arose by chance; clinical significance is the size of the treatment effect and whether it would change practice. With large samples, even tiny, clinically trivial effects become statistically significant (e.g. a 10-day median survival gain with P = 0.038); judge the effect size and its confidence interval, not just P.
  - Common pitfalls in statistical analysis: Clinical versus statistical significance (Abstract): "While statistical significance indicates the reliability of the study results, clinical significance reflects its impact on clinical practice."
  - Common pitfalls in statistical analysis: Clinical versus statistical significance (Text): "Statistical significance is heavily dependent on the study's sample size; with large sample sizes, even small treatment effects (which are clinically inconsequential) can appear statistically significant"
  - Common pitfalls in statistical analysis: Clinical versus statistical significance (Text): "Clinical significance, on the other hand, refers to the magnitude of the actual treatment effect"
  - Bias in research (Bias in data interpretation): "discussing differences which are statistically significant but are not clinically meaningful"
- STA-10 [verified]: The P value is the probability of observing an association or difference at least as large as the one found if the null hypothesis were true. H0 is rejected when P is below the preset alpha (conventionally 0.05). Misreadings: a non-significant P does not show there is no association (only that the observed one could be due to chance; absence of evidence is not evidence of absence); a smaller P does not mean a bigger or more important effect, and P values from trials of different sizes shouldn't be compared; P gives neither the size nor the direction of an effect. (Conditions: The P value is not the probability that H0 is true or that the result is due to chance; some sources (including Ranganathan, Banerjee) use that shorthand, but CDC's definition (conditional on H0) is the one to key. 'Absence of evidence...' is the Altman-Bland phrase, not quoted here.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: P value): "the probability of observing an association between two variables or a difference between two or more groups as large or larger than that observed, if the null hypothesis were true"
  - Hypothesis testing, type I and type II errors (P value): "The null hypothesis is rejected in favor of the alternative hypothesis if the P value is less than alpha, the predetermined level of statistical significance"
  - Hypothesis testing, type I and type II errors (P value): "“Nonsignificant” results — those with P value greater than alpha — do not imply that there is no association in the population"
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (P values): "A common misconception is that smaller P values imply that the treatment is more effective than if the P value were higher."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (P values): "Hence, it is inappropriate to compare the P values of trials of different sizes."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (P values): "From the above, it is clear that P values, by themselves, do not indicate either the magnitude or the direction of the difference."

