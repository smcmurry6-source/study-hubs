# Batch B01

### R01

**Stem:** In a sealant trial, a computer generates a random allocation list, but the list is pinned at the front desk, so clinicians can read the next assignment before deciding whether a child is eligible to enroll. What is the main flaw?

A. The sequence is not random, so chance cannot be assessed using probability theory
B. Restriction was not used, so unknown confounders are left unbalanced
C. Blinding is missing, so ascertainment bias becomes the main threat
D. The allocation is not concealed, so selection bias can enter at enrollment

**Keyed answer:** D

**Explanation:** The list was generated at random, but anyone enrolling can see the next assignment and steer which children enter each group, so allocation concealment has failed and selection bias can enter at enrollment. The tempting wrong answer is blinding: blinding hides the treatment after allocation and guards against performance and ascertainment bias, while this problem arises before allocation.

**Why each option:**
- A: The sequence itself was generated at random by computer; the flaw is who could see it before enrollment.
- B: Restriction controls only a known confounder; only randomization balances unknown ones, and here the open list is what undermines it.
- C: Blinding protects the assignment after allocation against performance and ascertainment bias; reading the next assignment before enrollment is a concealment failure.
- D: Correct. Concealment hides the upcoming assignment from those enrolling until allocation; without it, even a random sequence can be subverted and selection bias let in.

**Memory cue:** Before allocation: concealment (selection bias). After allocation: blinding (performance and detection bias).

**Tags:** cc CC41; fk FK10; cognitive level 2; difficulty 2; phase prof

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
- BIA-9 [verified]: Confounding is controlled at the design stage by randomization, restriction (enrolling only one level of the confounder, e.g. one age group or sex) and matching (common in case-control studies), and at the analysis stage by stratification (e.g. Mantel-Haenszel adjusted estimates) or multivariable regression. Only randomization, in a large enough study, balances unknown or unmeasured confounders; statistical analysis can't control confounders that were never identified. A clear difference between the crude and the adjusted estimate suggests confounding. (Conditions: Stratification works poorly with many confounders or a small sample; then multivariable models are used.)
  - How to control confounding effects by statistical analysis (Introduction): "There are various ways to modify a study design to actively exclude or control confounding variables ( 3 ) including Randomization, Restriction and Matching."
  - How to control confounding effects by statistical analysis (Introduction): "This reduces potential for confounding by generating groups that are fairly comparable with respect to known and unknown confounding variables."
  - How to control confounding effects by statistical analysis (Introduction): "Restriction eliminates variation in the confounder"
  - How to control confounding effects by statistical analysis (Statistical analysis): "There are mostly two options to dealing with confounders in analysis stage; Stratification and Multivariate methods."
  - How to control confounding effects by statistical analysis (Stratification): "If there is difference between Crude result and adjusted result (produced from strata) confounding is likely."
  - Identifying and avoiding bias in research (Table: Confounding): "Unknown confounders can only be controlled with randomization."
  - Identifying and avoiding bias in research (Confounding): "The role of unidentified confounders cannot be controlled using statistical analysis."

### R02

**Stem:** Investigators planning a trial of a desensitizing varnish set alpha at 0.05 and find that, with 40 participants, beta for the difference they expect is 0.40. Which change would raise the study's power to detect that same difference?

A. Lowering alpha to 0.01
B. Accepting a beta of 0.50
C. Blinding the examiners to group
D. Enrolling more participants

**Keyed answer:** D

**Explanation:** Power is 1 - beta, here 1 - 0.40 = 0.60, and a larger sample is the chief way to cut beta and so raise power. The tempting wrong answer is lowering alpha, which makes a false positive less likely but, with the same sample, raises beta and lowers power; lowering alpha and beta together needs a larger sample.

**Why each option:**
- A: Lowering alpha reduces the chance of a type I (false-positive) error, but with the same sample it raises beta and lowers power; reducing both usually requires more participants.
- B: A beta of 0.50 gives a power of 1 - 0.50 = 0.50, lower than the 0.60 planned.
- C: Blinding guards against bias, and errors due to bias are not type I or type II errors; it does not change beta.
- D: Correct. Increasing the sample size lowers beta, and power is 1 - beta, so more participants raise power.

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

### R03

**Stem:** A county program will offer periodontal screening to adults aged 30 years or older and wants to reach groups with the highest prevalence first. In Eke and colleagues' NHANES 2009-2014 analysis, which group had a higher prevalence of total periodontitis?

A. Adults who flossed regularly
B. Adults with self-reported diabetes
C. Women
D. Adults with a dental visit in the past 6 months

**Keyed answer:** B

**Explanation:** Eke's NHANES 2009-2014 analysis found total periodontitis among the highest in adults who self-reported diabetes (59.9%), men, smokers and those below the poverty level. The tempting wrong answer is a recent dental visit, but periodontitis was more common in people with a longer time since their last visit, as it was in those who did not floss regularly. These are risk indicators from a cross-sectional survey, useful for targeting screening, not proof of cause.

**Why each option:**
- A: Periodontitis was more prevalent in adults who did not floss regularly, not in those who did.
- B: Correct. Total periodontitis was among the highest in adults who self-reported diabetes (59.9%) in Eke's NHANES 2009-2014 analysis.
- C: Men (50.2%), not women, were the sex with the higher prevalence of total periodontitis.
- D: Periodontitis was more prevalent in adults who had not seen a dentist within the past 6 months, not in recent attenders.

**Memory cue:** Eke's high-prevalence groups: men, Mexican Americans, below the poverty level, smokers, diabetes, no flossing, no recent visit. Survey links, not proof of cause.

**Tags:** cc CC40; fk FK7; cognitive level 2; difficulty 2; phase prev

**Cited facts:**
- OEP-12 [verified]: In Eke et al. (NHANES 2009-2014), total periodontitis was greatest among men (50.2%), Mexican Americans (59.7%), adults below 100% of the federal poverty level (60.4%), current smokers (62.4%) and those with self-reported diabetes (59.9%), and was higher in people who did not floss regularly and with longer time since the last dental visit. Severe periodontitis was most prevalent among adults 65+, Mexican Americans, non-Hispanic Black adults and smokers. (Conditions: Associations from a cross-sectional survey: risk indicators, not proof of cause.)
  - Periodontitis in US Adults: National Health and Nutrition Examination Survey 2009-2014 (Results): "The prevalence of total periodontitis was greatest among men (50.2%), Mexican Americans (59.7%), adults below 100% of the FPL (60.4%), current smokers (62.4%), and those who self-reported diabetes (59.9%)."
  - Periodontitis in US Adults: National Health and Nutrition Examination Survey 2009-2014 (Abstract): "Severe periodontitis was most prevalent among adults 65 years or older, Mexican Americans, non-Hispanic blacks, and smokers."
  - Periodontitis in US Adults: National Health and Nutrition Examination Survey 2009-2014 (Discussion): "Notably, periodontitis was more prevalent among current smokers, people who did not regularly use dental floss, and those not having visited the dentist within the past 6 months."
- OEP-11 [verified]: Eke et al. (NHANES 2009-2014, full-mouth periodontal examination at 6 sites per tooth on all non-third-molar teeth): 42.2% of dentate US adults 30 years or older had periodontitis by the CDC/AAP case definitions, 7.8% severe and 34.4% nonsevere (mild or moderate). Nonsevere and total periodontitis increased with age; severe did not. (Conditions: Population: dentate, civilian noninstitutionalized adults 30+. NIDCR's data page reports the same Eke figures ('2 in 5 adults'). HP2030 OH-06 uses a different measure (moderate and severe, adults 45+).)
  - Periodontitis in US Adults: National Health and Nutrition Examination Survey 2009-2014 (Abstract): "An estimated 42% of dentate US adults 30 years or older had periodontitis, with 7.8% having severe periodontitis."
  - Periodontitis in US Adults: National Health and Nutrition Examination Survey 2009-2014 (Results): "Overall, 42.2% (standard error, ± 1.4) of adults 30 years or older in the United States had total periodontitis, consisting of 7.8% with severe periodontitis and 34.4% with nonsevere periodontitis"
  - Periodontitis in US Adults: National Health and Nutrition Examination Survey 2009-2014 (Results): "The prevalence of nonsevere (mild or moderate) and of total—but not of severe—periodontitis increased with age."
  - Periodontitis in US Adults: National Health and Nutrition Examination Survey 2009-2014 (Methods): "whose periodontitis status was assessed by means of a full-mouth periodontal examination at 6 sites per tooth on all non–third molar teeth."
  - Periodontal Disease in Adults (Age 30 or Older) (Overview): "2 in 5 adults are affected by some form of this disease."

### R04

**Stem:** A retirement town has a crude oral cancer mortality rate of 9 per 100,000 a year, and a college town has 4 per 100,000. In every 10-year age band, the college town's rate is equal to or higher than the retirement town's. Which conclusion is best supported?

A. Retirement town residents have the higher risk of oral cancer death at any given age
B. The crude rates compare the towns fairly because both are expressed per 100,000
C. The retirement town's higher crude rate shows that its oral cancer care is worse
D. The retirement town's older population, not higher risk by age, explains the gap

**Keyed answer:** D

**Explanation:** Mortality rises with age, so a town with an older population can have the higher crude rate even when its age-specific rates are no higher, which is what the bands show here. Age adjustment takes a weighted average of the age-specific rates on a common age distribution, and here it could not put the retirement town above the college town. The most tempting wrong answer reads the crude rate as risk at every age, which the age-band rates directly contradict.

**Why each option:**
- A: The age-specific rates show the opposite: at each age the college town's rate is equal or higher, so the crude gap reflects age structure, not risk by age.
- B: A common denominator unit does not remove differences in age distribution; only age adjustment (standardization) does.
- C: A crude rate mixes age structure into the comparison; the age-band rates give no sign of worse outcomes by age in the retirement town, so care is not what the data show.
- D: Correct. Mortality rises with age, so the older town's crude rate is higher without higher age-specific risk; age-adjusted rates would compare the towns fairly.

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

### R05

**Stem:** Each of the following is one of Bradford Hill's nine viewpoints for judging whether an observed association is causal EXCEPT one. Which is the EXCEPTION?

A. Consistency
B. Biological gradient
C. Blinding
D. Plausibility

**Keyed answer:** C

**Explanation:** Bradford Hill's nine viewpoints are strength, consistency, specificity, temporality, biological gradient, plausibility, coherence, experiment and analogy. Blinding is a step in running a study to limit bias, not one of his viewpoints for judging causation. The tempting wrong answer is biological gradient, but a dose-response relationship is one of the nine and supports a causal reading.

**Why each option:**
- A: Consistency is one of Bradford Hill's nine viewpoints.
- B: Biological gradient (dose-response) is one of Bradford Hill's nine viewpoints; its presence supports a causal association.
- C: Correct. Blinding is a design step that limits bias; it is not on Bradford Hill's list of nine viewpoints.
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

