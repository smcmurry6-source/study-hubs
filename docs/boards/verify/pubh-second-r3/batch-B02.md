# Batch B02

### R01

**Stem:** A 3-year trial of 12,000 adults finds that a new toothpaste costing four times as much as a standard one reduces new decayed or filled surfaces by 0.04 surfaces per person (95% CI 0.01 to 0.07; P = 0.01). A patient asks whether to switch. Which interpretation is best?

A. Statistically significant, but a 0.04-surface benefit is too small to matter clinically
B. A strong effect, because a P value this small shows a large benefit
C. Doubtful, because P = 0.01 means a 1% chance that the paste has no effect
D. Clinically important, because so large a trial found a significant difference

**Keyed answer:** A

**Explanation:** With 12,000 participants even a tiny difference reaches statistical significance; the effect size, 0.04 surfaces over 3 years with an upper confidence limit of 0.07, is what decides whether it matters to her. The tempting wrong answer reads P = 0.01 as a 1% chance that the paste does nothing, but the P value is calculated assuming no effect and says how often a difference this large would arise under that assumption.

**Why each option:**
- A: Correct. The result passes the significance test, but clinical significance rests on the size of the effect, and 0.04 surfaces over 3 years is too small to change practice.
- B: A smaller P value does not mean a bigger effect; P gives neither the size nor the direction of a difference.
- C: The P value is the probability of a difference at least this large if the paste had no effect, not the probability that it has no effect.
- D: Large samples make even clinically inconsequential differences reach significance; a significant result in a big trial says nothing about the size of the benefit.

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

### R02

**Stem:** A county reviews results from a randomized trial comparing community oral cancer screening with usual care. Each of the following findings in the screened group can arise from screening biases alone EXCEPT one. Which is the EXCEPTION?

A. A greater number of slow-growing tumors being detected
B. Longer average survival measured from the date of diagnosis
C. A larger share of cancers diagnosed at an early stage
D. Fewer deaths from oral cancer over the follow-up period

**Keyed answer:** D

**Explanation:** Lead-time bias, length bias and overdiagnosis can improve survival, stage and case counts without saving anyone. The reliable evidence is fewer deaths from the disease in the screened group of a randomized trial. The most tempting wrong pick is longer survival from diagnosis, which sounds like benefit but can arise from the earlier starting point alone.

**Why each option:**
- A: Screening preferentially catches slow-growing disease (length bias), and some of it would never have caused harm (overdiagnosis).
- B: Earlier detection starts the survival clock sooner, so survival can lengthen even if death comes at the same time (lead-time bias).
- C: A shift to earlier stage cannot show benefit by itself, because finding disease earlier need not change when a person dies.
- D: Correct. Fewer disease-specific deaths in the screened group of a randomized trial is the reliable test that screening saves lives.

**Memory cue:** Survival time lies (lead time, length, overdiagnosis); randomized-trial deaths tell the truth.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- BIA-12 [verified]: Screening biases make survival look better without saving lives. Lead-time bias: screening finds a disease earlier than symptoms would have, but earlier diagnosis doesn't change its course, so survival measured from diagnosis lengthens while the time of death is unchanged. Length (length-time) bias: screening preferentially detects slow-growing, less aggressive disease that is present longer before symptoms. Overdiagnosis, its extreme, finds disease that would never have caused harm. Because of these, survival and stage shift can't show benefit; a randomized trial showing fewer disease-specific deaths in the screened group is the reliable test. (Conditions: NCI (cancer.gov) on cancer screening; the same logic applies to any screening (e.g. oral cancer screening). The overdiagnosis percentages on the page are not keyed here.)
  - Cancer Screening Research: What Screening Statistics Mean (Lead-Time Bias in Cancer Screening): "Lead-time bias occurs when screening finds a cancer earlier than that cancer would have been diagnosed because of symptoms but the earlier diagnosis does nothing to change the course of the disease."
  - Cancer Screening Research: What Screening Statistics Mean (Length Bias and Overdiagnosis): "Length bias refers to the fact that screening is more likely to pick up slower-growing, less aggressive cancers, which can exist in the body longer than fast-growing cancers before symptoms develop."
  - Cancer Screening Research: What Screening Statistics Mean (Length Bias and Overdiagnosis): "The extreme example of length bias is overdiagnosis , in which a slow-growing cancer found by screening never would have caused harm or required treatment during a patient's lifetime."
  - Cancer Screening Research: What Screening Statistics Mean (How to Measure Lives Saved): "the only reliable way to know if a cancer screening test reduces deaths from cancer is through a randomized trial that shows a reduction in cancer deaths in people assigned to screening compared with people assigned to a control (usual care) group"

### R03

**Stem:** A dentist notes that the Healthy People 2030 baseline for complete tooth loss in adults aged 45 and older (9.1%, NHANES 2013-2016) is below the rate for ages 65-74 in CDC's 2024 surveillance report (NHANES 2017-March 2020) and concludes that tooth loss jumped. Which flaw invalidates that conclusion?

A. The figures mix self-report with examination data
B. The figures describe groups of different ages
C. The figures come from different survey years
D. The figures mix dentate adults with all adults

**Keyed answer:** B

**Explanation:** This objective (OH-05) covers adults aged 45 and older, while the CDC report splits them into narrower bands, with less edentulism at 50-64 (5.9%) than at 65-74 (11.4%). Including younger adults lowers the pooled figure, so the two numbers cannot show a jump; the 45-and-older figure for 2017-2020 is 8.9%. The most tempting wrong answer blames the different survey years, but comparing periods is how change is tracked.

**Why each option:**
- A: Both figures are NHANES estimates, and nothing given shows a change from examination to self-report.
- B: Correct. The objective pools everyone 45 and older, including ages with less edentulism, so it cannot be set against the 65-74 rate.
- C: A change over time is measured across survey periods, so differing years do not by themselves break the comparison.
- D: Complete tooth loss is reported among all adults, not only dentate ones, so the denominators do not explain the gap.

**Memory cue:** Compare like age bands: HP2030 OH-05 is adults 45+; the CDC report splits 35-49, 50-64, 65-74 and 75+.

**Tags:** cc CC40; fk FK10; cognitive level 2; difficulty 2; phase -

**Cited facts:**
- OEP-7 [verified]: In NHANES 2017-March 2020, edentulism (loss of all permanent teeth) rose with age: 1.2% at 35-49, 5.9% at 50-64, 11.4% at 65-74 and 19.7% at 75 years or older. Among adults 65+, it was more prevalent among non-Hispanic Black adults (21.8%), the high-poverty group (29.8%), those with less than a high school education (33.4%) and current smokers (29.4%). Mean permanent teeth fell from 27 at 20-34 to 19.8 at 75+. (Conditions: CDC Oral Health Surveillance Report 2024, Tables 15-18. Edentulism is the one measure reported for all adults, not only dentate ones. HP2030 OH-05 uses adults 45+ (8.9% in 2017-20).)
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Tooth Retention and Edentulism): "The prevalence of edentulism among adults increased from 1.2% at 35–49 years to 5.9% at 50–64 years, 11.4% at 65–74 years, and 19.7% at 75 years or older (Tables 16 and 18)."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Tooth Retention and Edentulism): "edentulism was more prevalent among those who were non-Hispanic Black (21.8%), were in the high poverty group (29.8%), had less than a high school education (33.4%), and were current smokers (29.4%)."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Data Definitions): "Edentulism is deﬁned as having lost all permanent teeth."
  - Oral Health Surveillance Report: Dental Caries, Tooth Retention, and Edentulism, United States, 2017-March 2020 (Tooth Retention and Edentulism): "The mean number of permanent teeth decreased with age, from 27 teeth at 20–34 years to 23.3 at 50–64 years, 21.7 at 65–74 years, and 19.8 at 75 years or older"
- OEP-17 [verified]: Healthy People 2030 adult oral health objectives (NHANES): OH-03 adults 20-74 with active or untreated tooth decay, baseline 25.6% (2013-16), target 22.0%; OH-04 adults 75+ with untreated root surface decay, baseline 21.4% (2015-16), target 13.6%; OH-05 adults 45+ who have lost all their natural teeth, baseline 9.1% (2013-16), target 6.3%; OH-06 adults 45+ with moderate and severe periodontitis, baseline 44.5% (2015-16), target 39.3%. The goal: improve oral health by increasing access to oral health care, including preventive services. (Conditions: ODPHP pages list OH-03 as target met (19.2% in 2017-20), OH-04 (15.5%) and OH-05 (8.9%) as little or no detectable change, OH-06 as baseline only; these statuses change. Note the age bands differ from the CDC surveillance report's.)
  - Healthy People 2030: OH-03 Reduce the proportion of adults with active or untreated tooth decay (Objective OH-03): "25.6 percent of adults aged 20 to 74 years had active or currently untreated tooth decay in 2013-16"
  - Healthy People 2030: OH-03 Reduce the proportion of adults with active or untreated tooth decay (Objective OH-03): "National Target: 22.0 percent"
  - Healthy People 2030: OH-04 Reduce the proportion of older adults with untreated root surface decay (Objective OH-04): "21.4 percent of adults aged 75 years and over had untreated root surface decay in 2015-16"
  - Healthy People 2030: OH-04 Reduce the proportion of older adults with untreated root surface decay (Objective OH-04): "National Target: 13.6 percent"
  - Healthy People 2030: OH-05 Reduce the proportion of adults aged 45 years and over who have lost all their teeth (Objective OH-05): "9.1 percent of adults aged 45 years and over had lost all of their natural teeth in 2013-16"
  - Healthy People 2030: OH-05 Reduce the proportion of adults aged 45 years and over who have lost all their teeth (Objective OH-05): "National Target: 6.3 percent"
  - Healthy People 2030: OH-06 Reduce the proportion of adults aged 45 years and over with moderate and severe periodontitis (Objective OH-06): "44.5 percent of adults aged 45 years and over had moderate and severe periodontitis in 2015-16"
  - Healthy People 2030: OH-06 Reduce the proportion of adults aged 45 years and over with moderate and severe periodontitis (Objective OH-06): "National Target: 39.3 percent"
  - Healthy People 2030: Oral Conditions objectives (Goal): "Goal: Improve oral health by increasing access to oral health care, including preventive services."

### R04

**Stem:** Two diagnostic assays for periodontitis each have an area under the receiver operating characteristic (ROC) curve of 0.84. In Nahm's account of ROC curves, which statement is NOT supported by that finding?

A. Both assays discriminate better than chance would
B. Both assays fall short of perfect discrimination
C. Both assays have the same sensitivity at a given cutoff
D. Both assays have equal global discrimination across cutoffs

**Keyed answer:** C

**Explanation:** AUC summarizes discrimination across all cutoffs, so equal AUCs do not mean equal sensitivity or specificity at any one cutoff; one assay may be more sensitive and the other more specific. An AUC of 0.84 is above the 0.5 of chance and below the 1.0 of a perfect test. The most tempting wrong pick is equal global discrimination, which is exactly what equal AUCs do show.

**Why each option:**
- A: Supported: an AUC of 0.5 marks no discrimination, so 0.84 indicates performance above chance.
- B: Supported: a perfect test has an AUC of 1.0, which 0.84 does not reach.
- C: Correct. This is not supported: AUC says nothing about sensitivity at a particular cutoff, and tests with similar AUCs can differ.
- D: Supported: the AUC is a global measure of discriminating power, and both assays have the same value.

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

### R05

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

