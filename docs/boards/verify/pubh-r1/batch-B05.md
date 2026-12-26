# Batch B05

### R01

**Stem:** In 40 patients starting a new antihypertensive, investigators measure unstimulated salivary flow (mL/min) before and 3 months after; the before-after differences are strongly skewed by a few extreme values. Which test best compares the two measurements?

A. Independent-samples t-test
B. Paired t-test
C. Wilcoxon signed-rank test
D. Mann-Whitney U test

**Keyed answer:** C

**Explanation:** Each patient is measured twice, so the data are paired, and the strongly skewed differences break the parametric assumption of a roughly normal continuous variable. The nonparametric test for two paired measurements is the Wilcoxon signed-rank test. The most tempting wrong answer is the paired t-test, which handles the pairing but assumes approximately normal data.

**Why each option:**
- A: The same patients are measured twice; using an unpaired test on paired data is a recognized error, and the skew also argues against a t-test.
- B: It respects the pairing, but a t-test assumes an approximately normal continuous variable, which these skewed differences are not.
- C: Correct. Paired measurements with non-normal differences call for the nonparametric counterpart of the paired t-test, the Wilcoxon signed-rank test.
- D: It is nonparametric, but it is the counterpart of the independent t-test and compares two separate groups, not one group measured twice.

**Memory cue:** Ask two questions: paired or not? normal or not? Paired + skewed = Wilcoxon signed-rank.

**Tags:** cc CC41; fk FK10; cognitive level 3; difficulty 2; phase prof

**Cited facts:**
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

### R02

**Patient:** Male, 47 years old
**Chief Complaint:** "My wife says my snoring keeps her up at night." (about 2 years)
**Background and/or Patient History:**
- Hypertension; seasonal allergic rhinitis
- Lisinopril 20 mg daily; loratadine 10 mg as needed
- Six-month recall; last restoration 3 years ago
- No known drug allergies
- Nonsmoker; 1-2 beers on weekends; drives a delivery truck
**Current Findings:**
- BP 136/86, pulse 74; BMI 31
- Scalloped lateral borders of the tongue; Mallampati class III
- The office can give either of two sleep apnea screening questionnaires: in their validation study, A had sensitivity 98% and specificity 75%; B had sensitivity 70% and specificity 98%

**Stem:** Which single result would most strongly support ruling out obstructive sleep apnea?

A. A positive result on questionnaire A
B. A positive result on questionnaire B
C. A negative result on questionnaire A
D. A negative result on questionnaire B

**Keyed answer:** C

**Explanation:** To rule a condition out, the dentist needs a test that rarely misses it: questionnaire A, at 98% sensitivity, produces few false negatives, so a negative result on it is the best support for ruling apnea out. The tempting answer is a negative result on questionnaire B, because its 98% specificity sounds reassuring, but specificity governs false positives; at 70% sensitivity B misses many people who have apnea, and its strong result is a positive one.

**Why each option:**
- A: This is the classic reversal: a highly sensitive test earns its value when negative, and with 75% specificity questionnaire A's positive results include many false positives.
- B: A positive result on the highly specific questionnaire points toward ruling apnea in (SpPin), not out.
- C: Correct. Questionnaire A's 98% sensitivity means few false negatives, so its negative result best supports ruling apnea out (SnNout).
- D: A negative on a test chosen for high specificity does not mean the disease is absent: at 70% sensitivity, questionnaire B misses many people who have apnea.

**Memory cue:** SnNout: Sensitive test, Negative result, rules OUT. SpPin: Specific test, Positive result, rules IN.

**Tags:** cc CC43; fk FK10; cognitive level 3; difficulty 2; phase dx

**Cited facts:**
- SCR-7 [verified]: Mnemonics SnNout and SpPin (Trevethan spells them snout and spin): a highly Sensitive test, when Negative, rules the condition out, because it produces few false negatives; a highly Specific test, when Positive, rules the condition in, because it produces few false positives. They hold only when sensitivity or specificity is very high, and they are weakened when the other measure is low. (Conditions: These are teaching mnemonics, not formal rules. Don't key "a sensitive test is good for confirming disease" or "a positive sensitive test rules in": that is the classic reversal.)
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Uses and misuses): "Expressed differently, high sensitivity permits people to be confidently regarded as not having a condition if their screening test yields a negative result."
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Uses and misuses): "This has led to the mnemonic snout (sensitive, negative, out"
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Uses and misuses): "Expressed differently, high specificity permits people to be confidently regarded as having a condition if their diagnostic test yields a positive result."
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Uses and misuses): "thus, the mnemonic spin (specific, positive, in"
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Uses and misuses): "The mnemonics snout and spin , it must be emphasized, pertain only when sensitivity and specificity are high."
- SCR-6 [verified]: Sensitivity and specificity describe the test in people whose disease status is already known; they do not tell you what an individual's result means. A positive result on a highly sensitive test does not mean the disease is present (the positives may include many false positives), and a negative result on a highly specific test does not mean it is absent. Reading them that way is "confusion of the inverse"; for decisions about an individual's result in most screening settings, PPV and NPV are the metrics to use. (Conditions: Trevethan's argument; the exception is when sensitivity or specificity is extremely high (SCR-7).)
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Uses and misuses): "Sensitivity does not provide the basis for informed decisions following positive screening test results because those positive test results could contain many false positive outcomes that appear in the cell labeled b in Figure 1 ."
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Uses and misuses): "Failing to appreciate the above major constraints on sensitivity and specificity arises from what is known in formal logic as confusion of the inverse"
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Uses and misuses): "These examples demonstrate the flaws in believing that a positive result on a highly sensitive test indicates the presence of a condition and that a negative result on a highly specific test indicates the absence of a condition."
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Uses and misuses): "PPV and NPV should be retained as the metrics of choice in those contexts"

### R03

**Stem:** A clinic tests a chairside reminder for fluoride varnish at two chairs for 2 weeks; the varnish rate for children rises from 50% to 65%, short of the 80% goal. The team keeps the reminder, adds a text message to parents and starts a second 2-week test. Deciding to keep and add to the change belongs to which PDSA step?

A. Plan
B. Do
C. Study
D. Act

**Keyed answer:** D

**Explanation:** In PDSA, Act is where the team adopts, adapts or abandons the change and moves to the next cycle; keeping the reminder and adding a text message adapts it. Comparing 65% with the 80% goal was the Study step that came before. The tempting wrong answer is Plan, because a new cycle is starting, but the decision on the tested change is made in Act.

**Why each option:**
- A: Plan sets out what will be tried, the measurable result expected and the steps; the next cycle's planning follows the decision, it is not the decision.
- B: Do is carrying out the reminder at the two chairs and observing, which already happened.
- C: Study compares the results with the goal (65% against 80%); deciding what to do with the change comes after it.
- D: Correct. Act is adopting, adapting or abandoning the change and then running the next cycle; the team adapted it.

**Memory cue:** Study = did we hit the goal? Act = keep, change or drop it, then cycle again.

**Tags:** cc CC54; fk FK10; cognitive level 2; difficulty 1; phase prof

**Cited facts:**
- QI-2 [verified]: The Plan-Do-Study-Act (PDSA) cycle tests a change on a small scale: Plan (what you will try, the measurable result you expect, the steps), Do (carry it out and observe), Study (compare the results with the goal: what was learned), Act (adopt, adapt or abandon the change, then run the next cycle or spread it). Cycles are kept short and small (a single step, a few clinicians) and repeated. (Conditions: AHRQ Health Literacy Universal Precautions Toolkit, Tool 2B (reviewed March 2024), which points to IHI. "Study" is sometimes written "Check" (PDCA): treat as the same step.)
  - Plan-Do-Study-Act (PDSA) Directions and Examples (Plan-Do-Study-Act Directions): "The Plan-Do-Study-Act (PDSA) method is a way to test a change that is implemented."
  - Plan-Do-Study-Act (PDSA) Directions and Examples (Plan-Do-Study-Act Directions): "Each PDSA cycle should be as brief as possible for you to gain knowledge that it is working or not"
  - Plan-Do-Study-Act (PDSA) Directions and Examples (Filling Out The Worksheet): "Study After implementation you will study the results. What did you learn? Did you meet your measurement goal?"
  - Plan-Do-Study-Act (PDSA) Directions and Examples (Filling Out The Worksheet): "And if it did not work, what you can do differently in your next cycle to address that. If it did work, are you ready to spread it across your entire practice?"

### R04

**Stem:** A trial randomizes 24 patients to two analgesic regimens after third molar surgery and finds no significant difference in pain (P = 0.40). A later trial of 600 patients shows that one regimen truly lowers pain. What best describes the first trial's conclusion?

A. Type II error: rejecting a true null hypothesis
B. Type I error: rejecting a true null hypothesis
C. Type II error: failing to reject a false null hypothesis
D. No error: a P of 0.40 shows that the two regimens work equally well

**Keyed answer:** C

**Explanation:** The null hypothesis (no difference) was actually false, since one regimen truly lowers pain, yet the small first trial did not reject it: a false negative, or type II error, the risk an underpowered study runs. The tempting wrong answer reads P = 0.40 as proof the regimens are equal, but a nonsignificant result does not show there is no difference.

**Why each option:**
- A: The label is right but the definition is not: rejecting a true null hypothesis is a type I error, and this trial rejected nothing.
- B: A type I error is a false positive; the first trial found no difference, so it rejected nothing.
- C: Correct. The null hypothesis was false and the trial failed to reject it, which is a type II (false-negative) error, likely with only 24 patients.
- D: A nonsignificant P does not show that no difference exists, and the later trial shows a real one, so the first conclusion was an error.

**Memory cue:** Missed a real effect = type II (beta), the small trial's risk.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase prof

**Cited facts:**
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

### R05

**Stem:** A study of a chairside salivary test for periodontitis enrolled 300 adults, each also given a full-mouth periodontal examination as the reference standard. Of 60 adults with periodontitis, 48 tested positive and 12 negative; of 240 without periodontitis, 36 tested positive and 204 negative. What is the specificity of the salivary test?

A. 57%
B. 80%
C. 85%
D. 94%

**Keyed answer:** C

**Explanation:** Specificity uses only the people the reference standard calls disease-free: of the 240 adults without periodontitis, the test correctly called 204 negative, so 204/240 = 85%. The most tempting slip is 94%, which also puts the 204 true negatives on top but divides by all 216 negative results; that is the negative predictive value, read across a row instead of down the disease-free column.

**Why each option:**
- A: 57% is 48/84, the share of positive results that were true (the positive predictive value), read across the test-positive row instead of down the no-disease column.
- B: 80% is 48/60, the sensitivity: it uses the column of adults with periodontitis, not the column of adults without it.
- C: Correct. Specificity is TN/(TN+FP) = 204/(204+36) = 204/240 = 85%, using only the adults the examination found free of periodontitis.
- D: 94% is 204/216, the share of negative results that were true (the negative predictive value), read across the test-negative row, not down the no-disease column.

**Memory cue:** Specificity runs down the no-disease column, d/(b+d); the rows give predictive values.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase dx

**Cited facts:**
- SCR-1 [verified]: A diagnostic or screening test is evaluated against a reference (gold) standard in a 2x2 table: test result in rows, true disease status in columns. True positive (TP) = diseased and test positive; false positive (FP) = not diseased but test positive; false negative (FN) = diseased but test negative; true negative (TN) = not diseased and test negative. In the usual lettering a = TP, b = FP, c = FN, d = TN. (Conditions: Lettering follows Trevethan's Figure 1 and Šimundić's Table 1 (reference standard in columns, test in rows). Some textbooks transpose the table; a stem should show its table or name the cells. The CDC 2x2 for exposure and disease (MEA records) uses the same a-b-c-d positions with exposure in rows and illness in columns.)
  - Measures of Diagnostic Accuracy: Basic Definitions (Sensitivity and specificity): "The first step in the calculation of sensitivity and specificity is to make a 2x2 table with groups of subjects divided according to a gold standard or (reference method) in columns, and categories according to test in rows"
  - Measures of Diagnostic Accuracy: Basic Definitions (Sensitivity and specificity): "(false positive (FP) –subjects without the disease with the value of a parameter of interest above the cut-off"
  - Measures of Diagnostic Accuracy: Basic Definitions (Sensitivity and specificity): "(false negative (FN) –subjects with the disease with the value of a parameter of interest below the cut-off"
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Foundations): "Sensitivity = [ a / ( a + c ) ] × 100 Specificity = [ d / ( b + d ) ] × 100 Positive predictive value ( PPV ) = [ a / ( a + b ) ] × 100 Negative predictive value ( NPV ) = [ d / ( c + d ) ] × 100"
- SCR-2 [verified]: Sensitivity is the proportion of people with the disease whom the test correctly calls positive: TP/(TP+FN) = a/(a+c), the probability of a positive test given disease. Specificity is the proportion of people without the disease whom the test correctly calls negative: TN/(TN+FP) = d/(b+d), the probability of a negative test given no disease. Sensitivity uses only the diseased column; specificity uses only the non-diseased column. (Conditions: Both are usually given as percentages. Neither can be computed from people with an unknown reference-standard status.)
  - Measures of Diagnostic Accuracy: Basic Definitions (Sensitivity and specificity): "Sensitivity is expressed in percentage and defines the proportion of true positive subjects with the disease in a total group of subjects with the disease (TP/TP+FN)."
  - Measures of Diagnostic Accuracy: Basic Definitions (Sensitivity and specificity): "Actually, sensitivity is defined as the probability of getting a positive test result in subjects with the disease (T+|B+)."
  - Measures of Diagnostic Accuracy: Basic Definitions (Sensitivity and specificity): "It is defined as a proportion of subjects without the disease with negative test result in total of subjects without disease (TN/TN+FP)."
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Sensitivity): "sensitivity is based solely on the cells labeled a and c in Figure 1 and, therefore, requires that all people in the analysis are diagnosed according to the reference standard as definitely having the target condition"
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Specificity): "Specificity is based on the cells labeled b and d in Figure 1"

### R06

**Stem:** A trial reports that a new desensitizing toothpaste lowered pain scores more than a control paste, P = 0.03, with alpha set at 0.05. Each of the following statements about this P value is correct EXCEPT one. Which is the EXCEPTION?

A. A difference at least this large would occur 3% of the time if there were no true difference
B. It supports rejecting the null hypothesis at this alpha
C. It gives a 3% probability that the null hypothesis is true
D. It does not show how large the pain reduction is

**Keyed answer:** C

**Explanation:** A P value is calculated assuming the null hypothesis is true: it is the chance of seeing a difference this big or bigger if there were no real difference. It is not the probability that the null hypothesis itself is true, so that statement is the exception. The statement on rejecting the null hypothesis is the tempting one to flag, but 0.03 is below the preset alpha of 0.05, so rejecting it is correct.

**Why each option:**
- A: This restates the definition: the probability of a difference as large or larger than observed if the null hypothesis were true; the statement is correct.
- B: P (0.03) is below the preset alpha (0.05), so the null hypothesis is rejected; the statement is correct.
- C: Correct. This is the exception: the P value is conditional on the null hypothesis being true, so it cannot be the probability that the null hypothesis is true.
- D: A P value says nothing about how big an effect is or which way it goes; the statement is correct.

**Memory cue:** P assumes H0 is true; it never measures how likely H0 is.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase prof

**Cited facts:**
- STA-10 [verified]: The P value is the probability of observing an association or difference at least as large as the one found if the null hypothesis were true. H0 is rejected when P is below the preset alpha (conventionally 0.05). Misreadings: a non-significant P does not show there is no association (only that the observed one could be due to chance; absence of evidence is not evidence of absence); a smaller P does not mean a bigger or more important effect, and P values from trials of different sizes shouldn't be compared; P gives neither the size nor the direction of an effect. (Conditions: The P value is not the probability that H0 is true or that the result is due to chance; some sources (including Ranganathan, Banerjee) use that shorthand, but CDC's definition (conditional on H0) is the one to key. 'Absence of evidence...' is the Altman-Bland phrase, not quoted here.)
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: P value): "the probability of observing an association between two variables or a difference between two or more groups as large or larger than that observed, if the null hypothesis were true"
  - Hypothesis testing, type I and type II errors (P value): "The null hypothesis is rejected in favor of the alternative hypothesis if the P value is less than alpha, the predetermined level of statistical significance"
  - Hypothesis testing, type I and type II errors (P value): "“Nonsignificant” results — those with P value greater than alpha — do not imply that there is no association in the population"
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (P values): "A common misconception is that smaller P values imply that the treatment is more effective than if the P value were higher."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (P values): "Hence, it is inappropriate to compare the P values of trials of different sizes."
  - Common pitfalls in statistical analysis: "P" values, statistical significance and confidence intervals (P values): "From the above, it is clear that P values, by themselves, do not indicate either the magnitude or the direction of the difference."
- STA-9 [verified]: The null hypothesis (H0) states that there is no association or difference (groups don't differ; the ratio measure equals 1); it is the formal basis of significance testing. The alternative hypothesis (H1) states that there is one; it is not tested directly but accepted by exclusion when H0 is rejected. A two-tailed hypothesis says only that a difference exists, in either direction; a one-tailed hypothesis specifies the direction and needs a smaller sample, but switching to one-tailed after seeing the data is improper.
  - Principles of Epidemiology in Public Health Practice, 3rd ed. (SS1978): Glossary (Glossary: hypothesis, null): "the supposition that two (or more) groups do not differ in the measure of interest"
  - Hypothesis testing, type I and type II errors (Null and alternative hypotheses): "The null hypothesis is the formal basis for testing statistical significance."
  - Hypothesis testing, type I and type II errors (Null and alternative hypotheses): "The alternative hypothesis cannot be tested directly; it is accepted by exclusion if the test of statistical significance rejects the null hypothesis."
  - Hypothesis testing, type I and type II errors (One- and two-tailed): "A two-tailed hypothesis states only that an association exists; it does not specify the direction."
  - Hypothesis testing, type I and type II errors (One- and two-tailed): "A one-tailed hypothesis has the statistical advantage of permitting a smaller sample size as compared to that permissible by a two-tailed hypothesis."

### R07

**Stem:** Each of the following is one of the six aims for health care quality that the Institute of Medicine set out in Crossing the Quality Chasm (2001) EXCEPT one. Which is the EXCEPTION?

A. Patient-centered
B. Efficient
C. Timely
D. Affordable

**Keyed answer:** D

**Explanation:** The six IOM aims are safe, effective, patient-centered, timely, efficient and equitable care. Affordable is not one of them. Efficient is the tempting one to flag, since it sounds like cost, but it is an aim of its own: care that does not waste resources or effort.

**Why each option:**
- A: Patient-centered care, which responds to each patient's needs, values and preferences, is one of the six aims.
- B: Efficient care, avoiding waste, is one of the six aims; it is not the same as affordable.
- C: Timely care, reducing waits and harmful delays, is one of the six aims.
- D: Correct. Affordability is not among the six aims (safe, effective, patient-centered, timely, efficient, equitable).

**Memory cue:** Six aims: safe, effective, patient-centered, timely, efficient, equitable.

**Tags:** cc CC54; fk FK10; cognitive level 1; difficulty 1; phase prof

**Cited facts:**
- QA-1 [verified]: The Institute of Medicine (now the National Academy of Medicine), in Crossing the Quality Chasm (2001), set six aims for health care quality: safe (avoiding injury from care meant to help), effective (evidence-based, avoiding both underuse and overuse), patient-centered (respectful of and responsive to the patient's preferences, needs and values), timely (reducing waits and harmful delays), efficient (avoiding waste) and equitable (no variation in quality by personal characteristics such as race, gender, ethnicity, geography or socioeconomic status). CMS ties its quality measures to the same six goals. (Conditions: Salmond & Echevarria 2017 (Table 2 reproduces the IOM aims) and CMS Quality Measures (2026). AHRQ's 'six domains' page states the same list but blocks automated reading. Mnemonic STEEEP is a teaching device, not the source's wording.)
  - Healthcare Transformation and Changing Roles for Nursing (Table 2): "Safe . Safety must be a system property of healthcare where patients are protected from injury by the system of care that is intended to help them."
  - Healthcare Transformation and Changing Roles for Nursing (Table 2): "Effective . Care and decision making must be evidence based with neither underuse nor overuse of the best available techniques."
  - Healthcare Transformation and Changing Roles for Nursing (Table 2): "Timely . The system must reduce waits and harmful delays."
  - Healthcare Transformation and Changing Roles for Nursing (Table 2): "Efficient. The system must avoid waste, including waste of equipment, supplies, ideas, time, and energy."
  - Healthcare Transformation and Changing Roles for Nursing (Table 2): "Equitable. Care must be provided equitably without variation in quality because of personal characteristics such as race, gender, ethnicity, geographic location, and socioeconomic status."
  - Healthcare Transformation and Changing Roles for Nursing (Table 2): "Patient-centered . Care must be respectful and responsive of individual patient's culture, social context, and specific needs"
  - Quality Measures (What are quality measures): "These goals include: effective, safe, efficient, patient-centered, equitable, and timely care."

### R08

**Stem:** A state Medicaid program reports the DQA's utilization of services measure (the share of enrolled children younger than 21 with any dental service during the year), which rose from 41% to 48% over 2 years. Which conclusion does that change support?

A. More enrolled children had first molars sealed by age 10
B. Dental care in the program became more effective
C. Fewer enrolled children developed new caries
D. More enrolled children received some dental care

**Keyed answer:** D

**Explanation:** The DQA classes this as a use-of-services measure: it counts children who had at least one dental service, so a rise shows more children using care. It says nothing on whether that care was better, which rules out the tempting answer that care became more effective. New caries would need an outcome measure, and sealants by age 10 are a separate DQA process measure.

**Why each option:**
- A: Sealants on permanent first molars by the 10th birthdate are the DQA's separate sealant measure, not what this one counts.
- B: Utilization tallies who used services; it does not grade the care, so it cannot show care became more effective.
- C: New caries is a change in health status, an outcome; this measure counts only who received a service.
- D: Correct. The measure counts enrolled children under 21 with at least one dental service in the year, so a rise means more children used care.

**Memory cue:** Utilization = who got in the door, not how good the care was.

**Tags:** cc CC54; fk FK10; cognitive level 2; difficulty 2; phase prof

**Cited facts:**
- QA-4 [verified]: A utilization measure counts use of services, not quality of care: the DQA's Utilization of Services measure is the percentage of enrolled children under 21 who received at least one dental service in the reporting year (numerator: children with at least one dental service; denominator: enrolled children under 21), classed as a use-of-services measure (not a process or outcome measure) tied to the IOM aim of equity. In dental benefits, utilization is the share of covered individuals who submitted one or more claims in a period. (Conditions: DQA 2026 specifications and ADA CDT Glossary. Other DQA pediatric measures include Preventive Services for Children, Treatment Services, Oral Evaluation, Care Continuity and Usual Source of Care.)
  - Utilization of Services, Dental Services: 2026 measure specifications (program/plan level) (Description): "Percentage of enrolled children under age 21 years who received at least one dental service within the reporting year"
  - Utilization of Services, Dental Services: 2026 measure specifications (program/plan level) (Measure type): "AHRQ Domain: Use of Services"
  - Utilization of Services, Dental Services: 2026 measure specifications (program/plan level) (Measure type): "Institute of Medicine Aim: Equity"
  - Glossary of Dental Administrative Terms (CDT) (utilization): "specifically measured as a percentage determined by dividing the number of covered individuals who submitted one or more claims by the total number of covered individuals."
  - Dental Quality Measures (Dental Quality Alliance) (Pediatric measures): "Preventive Services for Children"
- QA-2 [verified]: The Dental Quality Alliance's pediatric sealant measure (Sealant Receipt on Permanent First Molars) is the percentage of enrolled children who have ever received sealants on permanent first molars by their 10th birthdate, reported two ways: at least one sealant, and all four molars sealed. Denominator: enrolled children turning 10 in the reporting year; children whose four first molars were all treated (restored, extracted etc.) are excluded. It is a process measure (AHRQ domain) addressing the IOM aims of equity and effectiveness, reported at the health plan/program level. (Conditions: DQA 2026 measure specifications (program/plan level). A parallel measure covers permanent second molars. The DQA itself and Donabedian structure/process/outcome are prof QI-4 and QI-3.)
  - Sealant Receipt on Permanent 1st Molars: 2026 measure specifications (program/plan level) (Description): "Percentage of enrolled children who have ever received sealants on permanent first molar teeth by the 10th birthdate: (1) at least one sealant and (2) all four molars sealed"
  - Sealant Receipt on Permanent 1st Molars: 2026 measure specifications (program/plan level) (Denominator): "Unduplicated number of enrolled children with their 10th birthdate in the reporting year"
  - Sealant Receipt on Permanent 1st Molars: 2026 measure specifications (program/plan level) (Exclusions): "Children who have received treatment (restorations, extractions, endodontic, prosthodontic, and other dental treatments) on all four permanent first molars"
  - Sealant Receipt on Permanent 1st Molars: 2026 measure specifications (program/plan level) (Measure type): "AHRQ Domain: Process"
  - Sealant Receipt on Permanent 1st Molars: 2026 measure specifications (program/plan level) (Measure type): "Institute of Medicine Aim: Equity, Effectiveness"
- QI-3 [verified]: Donabedian's model classifies quality measures as structure, process or outcome. Structure is the setting and resources of care (physical facilities, equipment, staff and their training, organizational policies, finances); process is what is done in giving and receiving care (e.g., the share of children at risk who receive sealants or fluoride varnish); outcome is the change in the patient's health status attributable to the care (e.g., new caries, tooth loss). Structure influences process, which influences outcome. (Conditions: CMS Measures Management System (citing Donabedian 1980). The dental examples are ours. Most published dental quality measures are process measures (QI-4).)
  - Measure Development Theory (Measures Management System Hub) (The Donabedian Model): "Donabedian defined process of care as “a set of activities that go on within and between practitioners and patients”"
  - Measure Development Theory (Measures Management System Hub) (The Donabedian Model): "Donabedian defined outcome as “a change in a patient’s current and future health status that can be attributed to antecedent health care”"
  - Measure Development Theory (Measures Management System Hub) (The Donabedian Model): "Structure includes the physical setting, organizational policies, financial resources, the tools and resources available to providers of care, and much more."
  - Measure Development Theory (Measures Management System Hub) (The Donabedian Model): "The triad of structure, process, and outcome have a relationship in that the structural aspects have an influence on the processes of care which, in turn, influence the effect of care on health status."

### R09

**Stem:** At a referral clinic, cone-beam CT readings for vertical root fracture were checked against surgical exploration as the reference standard in 200 teeth. Of 150 fractured teeth, 120 read positive and 30 negative; of 50 teeth without fracture, 5 read positive and 45 negative. What is the negative predictive value of the reading?

A. 40%
B. 60%
C. 80%
D. 90%

**Keyed answer:** B

**Explanation:** The negative predictive value asks how many negative readings were truly free of fracture: 45 true negatives out of 75 negative readings (45 + 30) is 60%. The tempting slip is 90%, which puts the same 45 on top but divides by the 50 unfractured teeth; that is the specificity, read down a column. The value is low here because fractures were common in this referral sample, so many negative readings were missed fractures.

**Why each option:**
- A: 40% is 30/75, the share of negative readings that were wrong: the complement of the negative predictive value, not the value itself.
- B: Correct. NPV is TN/(TN+FN) = 45/(45+30) = 45/75 = 60%, read across the test-negative row.
- C: 80% is 120/150, the sensitivity, read down the fractured-teeth column rather than across the negative row.
- D: 90% is 45/50, the specificity: it shares the 45 true negatives on top but divides by all teeth without fracture (a column), not by all negative readings (a row).

**Memory cue:** NPV runs across the test-negative row, d/(c+d); it falls as the disease becomes more common.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase dx

**Cited facts:**
- SCR-1 [verified]: A diagnostic or screening test is evaluated against a reference (gold) standard in a 2x2 table: test result in rows, true disease status in columns. True positive (TP) = diseased and test positive; false positive (FP) = not diseased but test positive; false negative (FN) = diseased but test negative; true negative (TN) = not diseased and test negative. In the usual lettering a = TP, b = FP, c = FN, d = TN. (Conditions: Lettering follows Trevethan's Figure 1 and Šimundić's Table 1 (reference standard in columns, test in rows). Some textbooks transpose the table; a stem should show its table or name the cells. The CDC 2x2 for exposure and disease (MEA records) uses the same a-b-c-d positions with exposure in rows and illness in columns.)
  - Measures of Diagnostic Accuracy: Basic Definitions (Sensitivity and specificity): "The first step in the calculation of sensitivity and specificity is to make a 2x2 table with groups of subjects divided according to a gold standard or (reference method) in columns, and categories according to test in rows"
  - Measures of Diagnostic Accuracy: Basic Definitions (Sensitivity and specificity): "(false positive (FP) –subjects without the disease with the value of a parameter of interest above the cut-off"
  - Measures of Diagnostic Accuracy: Basic Definitions (Sensitivity and specificity): "(false negative (FN) –subjects with the disease with the value of a parameter of interest below the cut-off"
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Foundations): "Sensitivity = [ a / ( a + c ) ] × 100 Specificity = [ d / ( b + d ) ] × 100 Positive predictive value ( PPV ) = [ a / ( a + b ) ] × 100 Negative predictive value ( NPV ) = [ d / ( c + d ) ] × 100"
- SCR-3 [verified]: Positive predictive value (PPV) is the proportion of people with a positive test who truly have the disease: TP/(TP+FP) = a/(a+b), the probability of disease given a positive test. Negative predictive value (NPV) is the proportion of people with a negative test who truly do not have the disease: TN/(TN+FN) = d/(c+d). Predictive values are read across the test-result rows, and they answer the patient's question ("I tested positive; do I have it?"). (Conditions: Predictive values from one study apply only to a population with similar prevalence (SCR-5).)
  - Measures of Diagnostic Accuracy: Basic Definitions (Predictive values): "Positive predictive value (PPV) defines the probability of having the state/disease of interest in a subject with positive result (B+|T+)."
  - Measures of Diagnostic Accuracy: Basic Definitions (Predictive values): "Therefore PPV represents a proportion of patients with positive test result in total of subjects with positive result (TP/TP+FP)."
  - Measures of Diagnostic Accuracy: Basic Definitions (Predictive values): "NPV is defined as a proportion of subjects without the disease with a negative test result in total of subjects with negative test results (TN/TN+FN)."
  - Measures of Diagnostic Accuracy: Basic Definitions (Introduction): "predictive measures are most useful in predicting the probability of a disease in an individual"
  - Sensitivity, Specificity, and Predictive Values: Foundations, Pliabilities, and Pitfalls in Research and Practice (Foundations): "Positive predictive value ( PPV ) = [ a / ( a + b ) ] × 100 Negative predictive value ( NPV ) = [ d / ( c + d ) ] × 100"
- SCR-5 [verified]: Sensitivity, specificity and likelihood ratios are not influenced by disease prevalence, but predictive values depend heavily on it: as prevalence rises, PPV rises and NPV falls (PPV changes more). The same test therefore has a much lower PPV in a low-prevalence screening population than in a high-prevalence clinic population, and predictive values should not be carried to a setting with a different prevalence. (Conditions: Sensitivity and specificity can still vary with the spectrum of disease in the group studied (severity, stage), and Trevethan notes the 2x2 cell counts depend on the sample's prevalence and the test's stringency. The Bayes form in data is algebra from the 2x2 formulas, not quoted; a calculation item may use it or a worked 2x2 table.)
  - Measures of Diagnostic Accuracy: Basic Definitions (Sensitivity and specificity): "Neither sensitivity nor specificity are not influenced by the disease prevalence, meaning that results from one study could easily be transferred to some other setting with a different prevalence of the disease in the population."
  - Measures of Diagnostic Accuracy: Basic Definitions (Predictive values): "Unlike sensitivity and specificity, predictive values are largely dependent on disease prevalence in examined population."
  - Measures of Diagnostic Accuracy: Basic Definitions (Predictive values): "PPV is increasing, while NPV decreases with the increase of the prevalence of the disease in a population."
  - Measures of Diagnostic Accuracy: Basic Definitions (Predictive values): "Whereas the change in PPV is more substantial, NPV is somewhat weaker influenced by the disease prevalence."
  - Measures of Diagnostic Accuracy: Basic Definitions (Sensitivity and specificity): "Nonetheless, sensitivity and specificity can vary greatly depending on the spectrum of the disease in the studied group."

### R10

**Stem:** Investigators planning a trial of a desensitizing varnish set alpha at 0.05 and find that, with 40 participants, beta for the difference they expect is 0.40. Which change would raise the study's power to detect that same difference?

A. Accepting a beta of 0.50
B. Lowering alpha to 0.01
C. Enrolling more participants
D. Blinding the examiners to group

**Keyed answer:** C

**Explanation:** Power is 1 - beta, here 1 - 0.40 = 0.60, and a larger sample is the chief way to cut beta and so raise power. The tempting wrong answer is lowering alpha, which only makes a false positive less likely; lowering alpha and beta together needs a larger sample.

**Why each option:**
- A: A beta of 0.50 gives a power of 1 - 0.50 = 0.50, lower than the 0.60 planned.
- B: Lowering alpha reduces the chance of a type I (false-positive) error; it does not lower beta, and reducing both usually requires more participants.
- C: Correct. Increasing the sample size lowers beta, and power is 1 - beta, so more participants raise power.
- D: Blinding guards against bias, and errors due to bias are not type I or type II errors; it does not change beta.

**Memory cue:** Power = 1 - beta; more subjects is the main lever.

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase prof

**Cited facts:**
- STA-12 [verified]: Power = 1 - beta: the probability of detecting an effect of a specified size if it truly exists. Many studies set alpha 0.05 and beta 0.20 (power 0.80). Increasing the sample size is the main way to lower both alpha and beta (raise power); an underpowered study may miss a real effect (type II error). Sample size planning also needs the effect size to detect (smaller effects need more subjects). (Conditions: 'Smaller effects need more subjects' is implied by Banerjee's effect-size discussion, not quoted verbatim.)
  - Hypothesis testing, type I and type II errors (Alpha, beta and power): "The quantity (1 - β) is called power, the probability of observing an effect in the sample (if one), of a specified effect size or greater exists in the population."
  - Hypothesis testing, type I and type II errors (Alpha, beta and power): "Many studies s et al pha at 0.05 and beta at 0.20 (a power of 0.80)."
  - Hypothesis testing, type I and type II errors (Alpha, beta and power): "Reducing them, however, usually requires increasing the sample size."
  - Hypothesis testing, type I and type II errors (Type I and type II errors): "the investigator can reduce their likelihood by increasing the sample size"
- STA-11 [verified]: Type I error (alpha, false positive): rejecting a null hypothesis that is actually true, i.e. concluding there is an effect when there is none; alpha is the significance level, usually 0.05 (a 5% maximum chance). Type II error (beta, false negative): failing to reject a null hypothesis that is actually false, i.e. missing a real effect. Errors caused by bias are not called type I or II errors.
  - Hypothesis testing, type I and type II errors (Type I and type II errors): "A type I error (false-positive) occurs if an investigator rejects a null hypothesis that is actually true in the population; a type II error (false-negative) occurs if the investigator fails to reject a null hypothesis that is actually false in the population."
  - Hypothesis testing, type I and type II errors (Alpha, beta and power): "The probability of committing a type I error (rejecting the null hypothesis when it is actually true) is called α (alpha) the other name for this is the level of statistical significance."
  - Hypothesis testing, type I and type II errors (Alpha, beta and power): "The probability of making a type II error (failing to reject the null hypothesis when it is actually false) is called β (beta)."
  - Hypothesis testing, type I and type II errors (Type I and type II errors): "(Errors due to bias, however, are not referred to as type I and type II errors.)"

