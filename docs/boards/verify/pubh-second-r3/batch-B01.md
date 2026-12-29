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

A. It lies entirely above 0, so the reduction is statistically significant at the 0.05 level
B. Its point estimate of 0.75 makes the reduction statistically significant at the 0.05 level
C. It includes 1, so the reduction is not statistically significant at the 0.05 level
D. It is wider than 0.5, so the reduction is not statistically significant at the 0.05 level

**Keyed answer:** C

**Explanation:** For a ratio such as a risk ratio, the no-effect value is 1, and the interval of 0.49 to 1.15 contains it, so the result is not statistically significant at alpha 0.05. The most tempting wrong answer reads the interval against 0, which is the no-effect value only for a difference, not for a ratio.

**Why each option:**
- A: Zero is the no-effect value for a difference; for a ratio it is 1, and this interval (0.49 to 1.15) contains 1.
- B: A point estimate below 1 suggests a lower risk, but significance depends on whether the interval contains 1, and this one does.
- C: Correct. The no-effect value for a risk ratio is 1; an interval from 0.49 to 1.15 includes it, so the reduction is not statistically significant at the 0.05 level.
- D: Width reflects how precise the estimate is; significance depends on whether the interval contains the no-effect value of 1.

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

A. It breaks allocation concealment, so enrollment staff could have predicted assignments
B. It keeps the comparison unbiased and merely lowers the trial's power to find a difference
C. It departs from intention-to-treat, which keeps every randomized adult in the group assigned
D. It is acceptable, because fewer than 10% of the 440 adults who were randomized were left out

**Keyed answer:** C

**Explanation:** All 440 adults were randomized, but 40 who stopped rinsing were dropped, so the analysis no longer includes every randomized participant in the group to which each was allocated. Analyzing everyone as randomized is what preserves randomization's benefit and avoids bias from non-random loss of participants. The most tempting wrong answer is that a loss under 10% is acceptable, but intention-to-treat has no such allowance: keeping only those who followed the protocol is a per-protocol analysis, at most a secondary one.

**Why each option:**
- A: Allocation concealment hides the next assignment before a person is enrolled; these adults were dropped after randomization, which is a problem of analysis.
- B: Dropping participants after randomization can bias the comparison, because those left out may differ between groups; power is not the main problem.
- C: Correct. Intention-to-treat analyzes every randomized participant in the group to which they were allocated, whatever they did afterwards, preserving the benefit of randomization.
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
B. The placebo rinse in the trial
C. Fewer new cavities
D. The fluoride toothpaste by itself

**Keyed answer:** D

**Explanation:** In PICO, P is the patient or population, I the intervention, C the comparison and O the outcome. The restated question compares adding the rinse with a fluoride toothpaste by itself, so the toothpaste by itself is the comparison. The most tempting wrong answer is the placebo rinse, which was the trial's comparator, not the alternative named in the restated question.

**Why each option:**
- A: Adding the new rinse is what is being tested, the intervention (I), not the comparison.
- B: The placebo rinse was the trial's comparator; the restated question names the toothpaste by itself as the comparison.
- C: Fewer new cavities is the result the question measures, the outcome (O), not the comparison.
- D: Correct. The question compares adding the rinse with the toothpaste by itself, so the toothpaste by itself is the comparison (C).

**Memory cue:** PICO: Patient, Intervention, Comparison, Outcome. C is what the new option is weighed against in YOUR question.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 1; phase plan

**Cited facts:**
- EBD-3 [verified]: A focused clinical question is framed with PICO: Patient/Population, Intervention, Comparison, Outcome; variants add T (time frame, PICOT) or S (type of study, PICOS). Example: in an 11-year-old with palatally displaced maxillary canines (P), does extracting the primary canine (I), compared with watchful waiting (C), lead to canine eruption (O) after 4 years (T)? (Conditions: None.)
  - How to apply evidence-based principles in clinical dentistry (Formulation of well-structured clinical question): "The clinical question is structured in the form of Patient/population (P), Intervention (I), Comparison (C), Outcome (O), and Type of Studies (S) (PICOS)."
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Table 1): "Use PICOT: Population, Intervention, Comparison, Outcome and Time."
  - Practicing evidence-based Orthodontics: How to critically appraise a randomized controlled trial (Ask): "does the extraction of the deciduous canine, compared to no treatment or watchful waiting, result in successful eruption of canines after 4 years?"

### R05

**Stem:** Which approach to her decision best fits the ADA's definition of evidence-based dentistry?

A. Appraise the trial and combine it with expertise and her needs and wishes
B. Appraise the trial and combine it with her wishes and her insurance coverage
C. Appraise the trial and combine it with expertise, then apply it as written
D. Start from the trial, using expertise and her wishes only to fill gaps

**Keyed answer:** A

**Explanation:** The ADA defines evidence-based dentistry as the judicious integration of systematic assessments of clinically relevant evidence with the dentist's clinical expertise and the patient's treatment needs and preferences. None of the three stands in for the others. The most tempting wrong answer joins the trial to expertise and applies it as written, which drops her needs and preferences.

**Why each option:**
- A: Correct. The ADA definition integrates an assessment of the relevant evidence with the dentist's expertise and the patient's needs and preferences.
- B: Insurance coverage is not one of the three parts, and this choice leaves out the dentist's clinical expertise.
- C: Applying the result as written leaves out her needs and preferences, which are one of the three parts of the definition.
- D: The evidence does not outrank the other two; the ADA calls for integrating it with clinical expertise and the patient's needs and preferences.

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

## Case set (the items below share this patient box)

**Patient:** Female, 66 years old
**Chief Complaint:** "I keep getting soft spots on my teeth near the gums, and I just went on Medicare. Will it pay to fix them?" (3 months)
**Background and/or Patient History:**
- Hypertension; type 2 diabetes; osteoarthritis of both knees
- Lisinopril 20 mg daily; amlodipine 5 mg daily; metformin 1,000 mg twice daily; acetaminophen as needed
- Last dental cleaning 3 years ago, while she still had employer dental insurance; lower partial denture made 9 years ago
- Allergy: penicillin (rash)
- Retired school bus driver; lives alone; enrolled in Original Medicare (Parts A and B) last month and also in her state's Medicaid program; does not smoke
**Current Findings:**
- BP 138/84, pulse 74; HbA1c 7.4% last month (from her physician)
- Soft, cavitated root caries on the facial surfaces of teeth 22, 27 and 28; generalized facial recession of 2 to 3 mm
- Tooth 30: deep distal restoration with recurrent caries; tender to percussion; periapical radiograph shows a periapical radiolucency
- Reduced salivary pooling; lower partial denture with a fractured clasp on tooth 21

### R06

**Stem:** Which statement describes whether Original Medicare (Parts A and B) will pay to restore the root caries on teeth 22, 27 and 28?

A. Part B pays for them as outpatient care after the deductible
B. Neither part pays until she has been enrolled for a full year
C. They fall under Medicare's statutory dental exclusion
D. Part A pays the dentist's fee if she has them done in a hospital

**Keyed answer:** C

**Explanation:** Restoring root caries is a routine filling, and the Social Security Act bars Parts A and B from paying for the filling, removal or replacement of teeth, so in most cases fillings, cleanings, extractions and dentures go unpaid. The tempting wrong answer is the hospital route: Part A's inpatient exception pays for the hospital stay when her medical condition or the procedure's severity requires admission, never the dentist's fee for the fillings.

**Why each option:**
- A: Treating fillings as ordinary outpatient medical care misses the statute: routine fillings are excluded from Parts A and B alike.
- B: The exclusion is written into the statute and has no waiting period that lifts it; time enrolled does not change what Parts A and B pay for.
- C: Correct. By statute Parts A and B do not pay for filling, removing or replacing teeth, so routine restorations are not covered.
- D: The inpatient exception lets Part A pay the hospital for the stay when admission is medically required; it does not pay the dentist for the routine procedure.

**Memory cue:** Original Medicare + routine fillings, cleanings, extractions, dentures = excluded by statute; a hospital admission pays the hospital, not the dentist.

**Tags:** cc CC40; fk FK9; cognitive level 2; difficulty 1; phase prev

**Cited facts:**
- FIN-5 [verified]: Traditional Medicare (Parts A and B) excludes dental services: by statute (Social Security Act section 1862(a)(12), 42 USC 1395y(a)(12)) it does not pay for the care, treatment, filling, removal or replacement of teeth or structures directly supporting the teeth, so in most cases routine cleanings, fillings, extractions, dentures and implants are not covered (exceptions: the inpatient-hospital exception below and services inextricably linked to covered medical care, FIN-6). One statutory exception: Part A pays for the inpatient hospital stay when a patient's underlying medical condition or the severity of the dental procedure requires hospitalization. (Conditions: 42 USC 1395y(a)(12), 42 CFR 411.15(i); CMS and medicare.gov pages (2026). The inpatient exception pays the hospital services, not the dentist's fee for the routine dental procedure itself. Exceptions for dental services linked to covered medical care: FIN-6.)
  - 42 U.S.C. 1395y: Exclusions from coverage and medicare as secondary payer ((a)(12)): "where such expenses are for services in connection with the care, treatment, filling, removal, or replacement of teeth or structures directly supporting teeth, except that payment may be made under part A in the case of inpatient hospital services in connection with the provision of such dental services"
  - 42 U.S.C. 1395y: Exclusions from coverage and medicare as secondary payer ((a)(12)): "because of his underlying medical condition and clinical status or because of the severity of the dental procedure, requires hospitalization"
  - Dental services (Medicare coverage) (Coverage details): "In most cases, Medicare doesn't cover dental services like routine cleanings, fillings, tooth extractions (removals), or items like dentures and implants."

### R07

**Stem:** Two weeks later, her cardiologist schedules an aortic valve replacement and asks that the infection in tooth 30 be eliminated first. What may Original Medicare cover?

A. Nothing, because the statutory exclusion covers any treatment of teeth
B. Only the hospital stay, if she must be admitted to have tooth 30 treated
C. Her full dental treatment plan, including a new lower partial denture
D. The oral exam and treatment needed to clear tooth 30's infection before surgery

**Keyed answer:** D

**Explanation:** CMS lets Parts A and B pay for dental care that the success of a covered medical service depends on, and its examples include the exam and treatment that clear an oral infection before cardiac valve replacement. Payment needs documented exchange of information between her cardiologist and dentist, and these are Part B-covered dental services, which carry Part B's 20% coinsurance after the deductible. The tempting wrong answer is the hospital stay alone: that inpatient exception pays the hospital, but CMS's valve-replacement example covers the dental exam and treatment themselves.

**Why each option:**
- A: The exclusion has an exception for dental services that the success of covered medical care depends on, such as this one before valve replacement.
- B: The inpatient exception pays the hospital for an admission; CMS's valve-replacement example goes further and covers the dental exam and treatment that clear the infection.
- C: Only the care that clears the infection is tied to the valve surgery; dentures and preparing the mouth for them stay outside Medicare's dental coverage.
- D: Correct. CMS lists the exam and treatment to eliminate an oral infection before cardiac valve replacement as dental services Parts A and B can cover, provided her providers document their coordination.

**Memory cue:** Valve replacement, transplant, chemo, dialysis: the exam and treatment that clear the mouth's infection are covered if the medical and dental teams document coordination; Part B's 20% coinsurance applies.

**Tags:** cc CC40; fk FK9; cognitive level 3; difficulty 3; phase prev

**Cited facts:**
- FIN-6 [verified]: Under CMS policy (Medicare Dental Coverage page, read 2026-12-11), Medicare Parts A and B pay for dental services that are inextricably linked to the clinical success of a covered medical service, e.g., the dental exam and treatment to eliminate an oral or dental infection before or with organ or hematopoietic stem cell/bone marrow transplant, cardiac valve replacement or valvuloplasty, cancer chemotherapy, CAR T-cell therapy or high-dose antiresorptive therapy, and Medicare-covered dialysis for end-stage renal disease; and for head and neck cancer treatment, also care of dental complications afterward. Also covered: ridge reconstruction at the time of tumor removal and splints for a covered condition such as jaw dislocation. Coverage requires documented coordination between the medical and dental providers; since July 1, 2025 such claims must carry the KX modifier. The patient pays Part B's 20% coinsurance after the deductible. (Conditions: CMS, Medicare Dental Coverage, and medicare.gov (pages read 2026-12-11). The examples are CMS's list ('could include, but aren't limited to'). Dental services to prepare the mouth for dentures (e.g., alveoplasty) remain excluded. The list grew through the CY2023-2025 physician fee schedule rules; the year each service was added (e.g., 2023 transplant, valve, head and neck cancer; 2024 chemotherapy, CAR T, antiresorptives; 2025 dialysis) is unverified here, so don't key it. Check the CMS page for later changes.)
  - Medicare Dental Coverage (Dental Services Integral to Medicare Covered Services): "The dental services coverage exclusion doesn’t apply, and Medicare can pay under Part A and Part B, when dental services are inextricably linked to the clinical success of other Medicare-covered procedures or services."
  - Medicare Dental Coverage (Examples): "medically necessary diagnostic and treatment services to eliminate an oral or dental infection prior to or contemporaneously with these Medicare-covered services: Organ transplant, including hematopoietic stem cell and bone marrow transplant"
  - Medicare Dental Coverage (Examples): "Cardiac valve replacement"
  - Medicare Dental Coverage (Examples): "Valvuloplasty procedures"
  - Medicare Dental Coverage (Examples): "Chemotherapy, chimeric antigen receptor (CAR) T-cell therapy, and the administration of high-dose bone-modifying agents (antiresorptive therapy) when used to treat cancer"
  - Medicare Dental Coverage (Examples): "medically necessary diagnostic and treatment services to address dental or oral complications after, Medicare-covered treatment of head and neck cancer using radiation, chemotherapy, surgery, or any combination of these."
  - Medicare Dental Coverage (Examples): "Dental or oral examination performed as part of a comprehensive workup prior to, or contemporaneously with, Medicare-covered dialysis services for the treatment of ESRD."
  - Medicare Dental Coverage (Inextricably linked): "If the re’s no documented evidence to support the exchange of information, or integration, between the h ealthcare providers furnishing the medical services and the dental services , Medicare won’t cover and pay for dental services."
  - Medicare Dental Coverage (Claims): "Starting July 1, 2025, you must use the KX modifier to identify dental services inextricably linked to covered medical services."
  - Dental services (Medicare coverage) (Costs): "For Part B-covered dental services, you pay 20% of the"
  - Medicare Dental Coverage (Examples): "Dental ridge reconstruction done as a result of and at the same time as surgery to remove a tumor."
  - Medicare Dental Coverage (Examples): "Dental splints, only when used as part of covered treatment of a covered medical condition such as dislocated jaw joints."
- FIN-5 [verified]: Traditional Medicare (Parts A and B) excludes dental services: by statute (Social Security Act section 1862(a)(12), 42 USC 1395y(a)(12)) it does not pay for the care, treatment, filling, removal or replacement of teeth or structures directly supporting the teeth, so in most cases routine cleanings, fillings, extractions, dentures and implants are not covered (exceptions: the inpatient-hospital exception below and services inextricably linked to covered medical care, FIN-6). One statutory exception: Part A pays for the inpatient hospital stay when a patient's underlying medical condition or the severity of the dental procedure requires hospitalization. (Conditions: 42 USC 1395y(a)(12), 42 CFR 411.15(i); CMS and medicare.gov pages (2026). The inpatient exception pays the hospital services, not the dentist's fee for the routine dental procedure itself. Exceptions for dental services linked to covered medical care: FIN-6.)
  - 42 U.S.C. 1395y: Exclusions from coverage and medicare as secondary payer ((a)(12)): "where such expenses are for services in connection with the care, treatment, filling, removal, or replacement of teeth or structures directly supporting teeth, except that payment may be made under part A in the case of inpatient hospital services in connection with the provision of such dental services"
  - 42 U.S.C. 1395y: Exclusions from coverage and medicare as secondary payer ((a)(12)): "because of his underlying medical condition and clinical status or because of the severity of the dental procedure, requires hospitalization"
  - Dental services (Medicare coverage) (Coverage details): "In most cases, Medicare doesn't cover dental services like routine cleanings, fillings, tooth extractions (removals), or items like dentures and implants."

### R08

**Stem:** She asks whether a Medicare Advantage (Part C) plan could pay for routine dental care such as fillings. Under CMS policy, how would that coverage arise?

A. Through the Part A exception for a dental hospital stay
B. Through a dental package that CMS requires each plan to include
C. Through an added benefit whose dental coverage each plan chooses to set
D. Through a preventive benefit CMS caps at cleanings and exams

**Keyed answer:** C

**Explanation:** CMS says that under Part C some Medicare Advantage plans may cover routine and other dental care as an extra benefit, so whether she gets fillings covered, and how much, depends on the plan she picks. The tempting wrong answer is a CMS-required dental package: there is no federal package, and a plan may add no dental benefit at all. Part A's dental exception pays for a needed hospital stay, not for the dental work itself.

**Why each option:**
- A: Part A's exception pays the inpatient hospital services when a patient's condition or the procedure requires admission, not routine dental work such as fillings.
- B: CMS describes dental coverage in Medicare Advantage as something some plans may add, varying by plan, not a package every plan must carry.
- C: Correct. Under Part C, some Medicare Advantage plans add routine and other dental services as an extra benefit, and what is covered differs by plan.
- D: CMS sets no such cap: the plans that add dental benefits may cover routine and other dental services, fillings included.

**Memory cue:** Medicare Advantage (Part C): SOME plans add routine dental as an extra benefit; read the plan.

**Tags:** cc CC40; fk FK9; cognitive level 2; difficulty 2; phase prev

**Cited facts:**
- FIN-7 [verified]: Under Medicare Part C, some Medicare Advantage plans cover routine and other dental services as an added (supplemental) benefit; what they cover varies by plan. People dually eligible for Medicare and Medicaid may get routine dental coverage through their state Medicaid program, depending on the state. (Conditions: CMS, Medicare Dental Coverage (2026). 'Supplemental' is the usual term for these MA extras; the page says 'added benefit'. Don't key a share of MA plans offering dental.)
  - Medicare Dental Coverage (Medicare Part C): "Under Medicare Part C, some Medicare Advantage (MA) plans may cover and pay for routine and other dental services as an added benefit."
  - Medicare Dental Coverage (Dual eligibles): "Some states may cover and pay for routine and other dental services for people dually eligible for Medicare and Medicaid."
- FIN-5 [verified]: Traditional Medicare (Parts A and B) excludes dental services: by statute (Social Security Act section 1862(a)(12), 42 USC 1395y(a)(12)) it does not pay for the care, treatment, filling, removal or replacement of teeth or structures directly supporting the teeth, so in most cases routine cleanings, fillings, extractions, dentures and implants are not covered (exceptions: the inpatient-hospital exception below and services inextricably linked to covered medical care, FIN-6). One statutory exception: Part A pays for the inpatient hospital stay when a patient's underlying medical condition or the severity of the dental procedure requires hospitalization. (Conditions: 42 USC 1395y(a)(12), 42 CFR 411.15(i); CMS and medicare.gov pages (2026). The inpatient exception pays the hospital services, not the dentist's fee for the routine dental procedure itself. Exceptions for dental services linked to covered medical care: FIN-6.)
  - 42 U.S.C. 1395y: Exclusions from coverage and medicare as secondary payer ((a)(12)): "where such expenses are for services in connection with the care, treatment, filling, removal, or replacement of teeth or structures directly supporting teeth, except that payment may be made under part A in the case of inpatient hospital services in connection with the provision of such dental services"
  - 42 U.S.C. 1395y: Exclusions from coverage and medicare as secondary payer ((a)(12)): "because of his underlying medical condition and clinical status or because of the severity of the dental procedure, requires hospitalization"
  - Dental services (Medicare coverage) (Coverage details): "In most cases, Medicare doesn't cover dental services like routine cleanings, fillings, tooth extractions (removals), or items like dentures and implants."

### R09

**Stem:** She also asks what dental care her state Medicaid enrollment will provide. Which answer is accurate?

A. Adult dental benefits set by Medicare, since she is in both programs
B. Emergency extractions, the federal floor for adult enrollees
C. Whatever adult dental benefits her state chooses, with no federal minimum
D. A federal minimum of exams, cleanings and fillings in every state

**Keyed answer:** C

**Explanation:** Medicaid dental coverage for adults is optional: each state decides what, if any, dental benefits its adult enrollees get, and federal law sets no minimum. So the answer depends on her state. The tempting wrong answer is an emergency-only floor, which some states may offer but which no federal rule requires.

**Why each option:**
- A: Medicare does not set Medicaid's dental benefit; for someone in both programs, routine dental coverage through Medicaid is the state's decision.
- B: Emergency-only care is one level a state might pick, but it is not a federal floor: there are no minimum requirements for adults.
- C: Correct. States have flexibility over adult Medicaid dental benefits and federal law sets no minimum, so her coverage depends on her state.
- D: Federal law sets no minimum adult dental benefit, so exams, cleanings and fillings are covered only where a state chooses to cover them.

**Memory cue:** Adult Medicaid dental = optional, state by state, no federal minimum (children are a different story).

**Tags:** cc CC54; fk FK9; cognitive level 2; difficulty 2; phase prev

**Cited facts:**
- FIN-3 [verified]: Adult dental coverage in Medicaid is optional: each state decides what dental benefits, if any, adult enrollees receive, and federal law sets no minimum, so adult Medicaid dental benefits range from none or emergency-only to extensive and vary by state. (Conditions: medicaid.gov, Dental Care (2026). 'None or emergency-only to extensive' is our summary of 'no minimum requirements'; don't key a count of states with each level from this record.)
  - Dental Care (Medicaid benefits) (Dental Benefits for Adults in Medicaid): "States have flexibility to determine what dental benefits are provided to adult Medicaid enrollees. There are no minimum requirements for adult dental coverage."
- FIN-7 [verified]: Under Medicare Part C, some Medicare Advantage plans cover routine and other dental services as an added (supplemental) benefit; what they cover varies by plan. People dually eligible for Medicare and Medicaid may get routine dental coverage through their state Medicaid program, depending on the state. (Conditions: CMS, Medicare Dental Coverage (2026). 'Supplemental' is the usual term for these MA extras; the page says 'added benefit'. Don't key a share of MA plans offering dental.)
  - Medicare Dental Coverage (Medicare Part C): "Under Medicare Part C, some Medicare Advantage (MA) plans may cover and pay for routine and other dental services as an added benefit."
  - Medicare Dental Coverage (Dual eligibles): "Some states may cover and pay for routine and other dental services for people dually eligible for Medicare and Medicaid."

### R10

**Stem:** To prevent new root caries, which statement about her fluoride care fits the ADA's 2013 topical fluoride recommendations for patients at elevated caries risk?

A. Fluoride varnish is reserved for children younger than 6 years
B. Daily fluoride tablets suit her as an adult at elevated caries risk
C. Fluoride varnish needs two or more applications a year
D. Fluoride prophylaxis paste at her cleanings is enough on its own

**Keyed answer:** C

**Explanation:** New root caries with recession and reduced saliva put her at elevated risk. For patients 6 or older the ADA's 2013 recommendations list 2.26% fluoride varnish (or 1.23% APF gel, or prescription 0.5% home gel or paste, or 0.09% rinse), and varnish must be reapplied, at least twice a year, for its benefit to last. The tempting wrong answer is prophylaxis paste at each cleaning: the FDA and ADA do not count fluoride prophy paste by itself as effective caries prevention. Varnish is the only professional option listed for children under 6, not a product limited to them, and dietary tablets are for children.

**Why each option:**
- A: Varnish is the only professional fluoride the ADA lists under age 6, but it is also listed for patients 6 or older, adults included.
- B: Dietary fluoride supplements are for children at high risk with low-fluoride water (6 months to 16 years under the ADA), not a 66-year-old.
- C: Correct. The ADA lists 2.26% fluoride varnish for patients at elevated risk, and it needs at least two applications a year for sustained benefit.
- D: Fluoride prophylaxis paste on its own is not regarded by the FDA or ADA as an effective way to prevent caries.

**Memory cue:** Varnish 2.26% (22,600 ppm): at least 2x a year, at any age. Prophy paste alone does not count; tablets are for kids.

**Tags:** cc CC53; fk FK7; cognitive level 2; difficulty 2; phase prev

**Cited facts:**
- FLU-19 [verified]: ADA 2013 topical fluoride recommendations for patients at elevated caries risk: 2.26% fluoride varnish or 1.23% APF gel (or prescription home-use 0.5% gel or paste, or 0.09% rinse) for patients 6 or older; only 2.26% fluoride varnish for children under 6. Varnish (2.26% fluoride = 22,600 ppm) needs at least 2 applications a year for sustained benefit. Fluoride prophylaxis paste alone is not considered effective caries prevention. (Conditions: Professional gel or foam mainly benefits high-risk persons. Varnish is FDA-cleared as a device (for sensitivity), used off-label for caries.)
  - Fluoride: Topical and Systemic Supplements (2013 recommendations): "2.26% fluoride varnish or 1.23% fluoride (acidulated phosphate fluoride) gel, or a prescription-strength, home-use 0.5% fluoride gel or paste or 0.09% fluoride mouthrinse for patients 6 years or older"
  - Fluoride: Topical and Systemic Supplements (2013 recommendations): "Only 2.26% fluoride varnish was recommended for children younger than 6 years"
  - Fluoride: Topical and Systemic Supplements (Fluoride varnish): "Varnishes must be reapplied at regular intervals with at least 2 applications per year needed for sustained benefit."
  - Fluoride: Topical and Systemic Supplements (Prophylaxis paste): "Fluoride prophylaxis paste alone is not considered by the U.S. Food and Drug Administration (FDA) or ADA an effective method to prevent dental caries."
- FLU-11 [verified]: Dietary fluoride supplements (tablets, lozenges, drops; mostly sodium fluoride) are for children at high caries risk whose primary drinking water is low in fluoride (ADA: ages 6 months to 16 years). ADA 2010 dosage schedule (mg fluoride ion/day), by water fluoride <0.3 / 0.3-0.6 / >0.6 ppm: birth-6 months none/none/none; 6 months-3 years 0.25/none/none; 3-6 years 0.50/0.25/none; 6-16 years 1.0/0.50/none. 2.2 mg sodium fluoride contains 1 mg fluoride ion. For children under 6, the prescriber weighs caries risk against the risk of fluorosis. (Conditions: Changed 2025: FDA (October 31, 2025, FLU-12) concluded unapproved ingestible fluoride products should not be used under age 3 or in older children not at high risk, and acted to restrict them; the ADA page (updated 2023) predates it. USPSTF 2021 (CPG-1) still says from 6 months where water is deficient. Name the source in a stem; don't key the under-3 dose as current FDA-endorsed practice.)
  - Fluoride: Topical and Systemic Supplements (Supplements): "Fluoride supplements can be prescribed for children ages 6 months to 16 years who are at high risk for tooth decay and whose primary drinking water has a low fluoride concentration."
  - Fluoride: Topical and Systemic Supplements (Dosage schedule 2010): "<0.3 0.3-0.6 >0.6 Birth-6 months None None None 6 months-3 years 0.25 mg/day** None None 3-6 years 0.50 mg/day 0.25 mg/day None 6-16 years 1.0 mg/day 0.50 mg/day None"
  - Fluoride: Topical and Systemic Supplements (Dosage schedule footnotes): "**2.2 mg sodium fluoride contains 1 mg fluoride ion"
  - Recommendations for Using Fluoride to Prevent and Control Dental Caries in the United States (Judiciously prescribe fluoride supplements): "For children aged <6 years, the dentist, physician, or other health-care provider should weigh the risk for caries without fluoride supplements, the caries prevention offered by supplements, and the potential for enamel fluorosis."

