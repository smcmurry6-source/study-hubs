---
type: task
status: blocked
hub: boards
created: 2026-12-05
requested-by: Sam
due:
waiting-on: Sam picks which proposals become work (the questions at the end)
agent: Claude Code
pr:
---

# The boards audit of 2026-12-05: plan, progress, the INBDE's scope, and a launch after Review of Systems

## Goal

Sam, 2026-12-05: "audit the boards plan, progress, and long term outlook for the overall hub ecosystem. Make sure it is
accurate and focused to the scope and quality of the indbe. propose any changes needed. i was thinking of trying to make it
live after review of systems", and, in a later message, the ADA's Oral Health Topics "for context and potential content".
This note keeps the findings and proposals so they don't live only in that chat. Nothing here is decided: each box is a
proposal Sam can approve, change or drop.

## Context

- [The boards hub note](../hubs/boards.md), [the move onto the engine](2026-11-22-boards-onto-the-engine.md), and on
  `claude/boards-hub`: `docs/boards/NEXT.md`, `DECISIONS.md`, `PLAN_V2.md`, `ENGINE_PLAN.md`, `BUILD_SPEC.md` (sections
  3, 4, 7 and 8) and `research/inbde.md` (the INBDE's format, weights and units, from JCNDE's own documents).
- The Drive folder "Boards" holds JCNDE's documents (candidate guide, Domain of Dentistry, test specifications, item
  development guide and appendices, acronyms, sample questions), all added 2026-10-26 and already cited by
  `research/inbde.md`. No newer boards file was found there on 2026-12-05. UAB's 2026-27 academic calendar is in a
  classmate's shared Drive folder.
- The ADA's Oral Health Topics index (https://www.ada.org/resources/ada-library/oral-health-topics, read 2026-12-05):
  59 topics.
- [The whole-site evaluation](2026-11-27-site-evaluation.md) and [the plan for years](2026-11-22-sustainable-for-years.md),
  for the ecosystem findings.

## Where it stands (2026-12-05)

- **The engine side is mostly done.** T-07 (the converter, on the branch), T-08, T-09, T-10, T-11 and T-13 (on `main`).
  Not started: T-12 (spaced review settings, Today's 12, readiness), T-14 (mock case blocks), T-15 (art and wiring),
  T-16 and T-17 (Chairside). `claude/boards-hub` last brought `main` in on 2026-11-20 (#509), so T-08's boards side and the
  inbox's boards lines are still waiting.
- **The content side has not moved since 2026-10-14.** On the branch: no question is published (`questions.json` is
  empty; pharm and medcx show as coming), Core and Deep dive notes for pharm and medcx (about 20,600 words), and 337 fact
  records from 153 sources. Waiting in PRs, every one last touched 2026-10-14: 60 medcx draft items (#91: the checker
  found 44 to fix, 7 with a high flag; fixes pushed, stage 4b never run), perio notes and blueprint (#87, one small fix),
  endo, anesthesia and gap facts (#103, #104, #106), and the tooling (#94, #98, #99, #110, #111). The 20 benchmark items
  in `docs/boards/bench/` are verified but not in any unit.
- **The schedule has slipped a release.** `BUILD_SPEC.md` 8.2 put R1a (the hub and medcx) in November 2026 and R1c
  (Chairside) in December to January. November's boards work went into the engine, which was the right order, but it
  means the first question is still to be published with about 20 months to the exam.
- **The plan's division of labor never ran past its first two days.** `PLAN_V2.md` has Codex drafting, a non-Anthropic
  checker on OpenRouter and Sam dispatching tasks. Codex's PRs all date from 2026-10-13/14, no OpenRouter key was ever
  set, and every brief since has been built by a Claude Code session.

## Findings

### A. Accuracy

1. **UAB's INBDE window is August to mid-October, not "about August".** The 2026-27 academic calendar: "Monday, August
   3 – Sunday, October 11: D4 take INBDE within this timeframe." Sam's class is D2 this year, so its window is most likely
   August to October 2028 (the 2028-29 calendar isn't out). The hub note, `docs/boards/DECISIONS.md`, the storage plan
   (the inbox's "Boards' page coming down") and `config.EXAM_NOTE` ("INBDE ~Aug 2028") all say about August, so the page
   would come down two months early on that reading.
2. **ADEX lingers after "INBDE only"** (2026-11-26): PR #70's title ("INBDE + ADEX"), the Goal of
   [the engine task](2026-11-22-boards-onto-the-engine.md), the fact records' `exam: ["inbde", "adex"]` and #91's items'
   `exam` field.
3. **The site's question-format rules clash with the INBDE's format.** The 2026 candidate guide (p. 12): every INBDE item
   is multiple choice with three to five options and one correct or best answer, in four styles: completion, direct
   question, negatively worded (EXCEPT, LEAST, NOT) and patient box. Sam's site-wide rules
   ([two-statement-and-true-false](../rules/two-statement-and-true-false.md), [numbered-statements](../rules/numbered-statements.md),
   [which-statement-questions](../rules/which-statement-questions.md)) need, on a hub with course groups, at least 3
   two-statement, 5 true/false, 2 numbered-statement and one of each "which statement" item **per group**
   (`FORMAT_MIN`, `WHICH_MIN` in `tools/ci/smoke.js`). True/false has two options, which the INBDE never uses, and
   `BUILD_SPEC.md` 4.1 rules out two-statement items. The day medcx is published, CI fails boards unless it writes items
   in formats the exam doesn't use. Review of Systems kept the formats ("Mostly board-style", Sam, 2026-11-19), so this is
   Sam's call. A "which statement is true" item is an ordinary four-option item and fits the INBDE as it is.
4. **No reasoning-level items yet.** #91's 60 items are tagged 5 recall, 55 application and **0 reasoning** (cognitive
   level 3, IDG p. 28). Since the stricter standard of June 2024, 7.2% of first-time takers from accredited schools failed
   in 2025 (0.4% in 2023), and the check-ins on past hubs keep saying "the exam asked different things" or "the hub was
   easier" ([site evaluation](2026-11-27-site-evaluation.md), section 3). The blueprints set no share of level-3 items.
5. **Guideline versions:** the INBDE keys follow JCNDE's "Recent and Forthcoming Updates" list (2017 AAP/EFP perio
   classification, 2017 AHA blood pressure, 2021 AHA prophylaxis, 2020 ASA status, 2020 IADT trauma, cigarettes per day, no
   film processing). Newer guidelines than the list names exist for some (the 2025 AHA/ACC blood pressure guideline, which
   the facts already cite), and many ADA topic pages are dated 2021 to 2023. The verifier already checks older and newer
   versions; the list is the tie-breaker, and it should be read again before each release (`research/inbde.md` 1.8).
6. **No real images yet.** Items that ask you to read a diagnostic result should use a real clinical image (IDG p. 20).
   `PLAN_V2.md` approved openly licensed radiographs, photos and histology with a license record per image, but none has
   been sourced and the record's format isn't written. Radiology (U6) and oral pathology (U5), 12% of the bank, can't be
   done without it.

### B. Scope and order

7. **Practice and Profession comes last though it is 21.8% of the exam.** Behavioral science, ethics and practice
   management (U18) and research, biostatistics and community health (U19) are R6 (February to April 2028), infection
   control (U17) R3. FK9 and FK10 together are 20.4% of items. These units need no clinic experience, change slowly, have
   open primary sources (the ADA Code, CDC, OSHA) and are where a D2 can bank points early. Move them up.
8. Foundation knowledge (U1-U4) in R5 (November 2027 to January 2028) holds up: the INBDE asks it inside clinical items, and
   the bank rule (at least half of each clinical unit's items with a primary FK1-FK7) carries it meanwhile.
9. **The release dates in `BUILD_SPEC.md` 8.2 and 8.3 are stale.** Re-based on the window: every unit published by about
   May 2028 (the end of D3), the full-length exam blocks and the final quota balancing by June, a summer of review.
10. **The pace that needs:** 1,140 items and 17 units in about 18 months is about one unit (60 items, about 1M tokens) a
    month, steady. Nothing else in the plan is as close to the critical path.

### C. The pipeline

11. Either restart the plan's split (Codex drafting, an OpenRouter checker) or make the Claude-only mode of `NEXT.md` the
    standing one: fresh-context checker agents, two passes on high-risk items, and the 10-item spot check for Sam on each
    unit from the review sheets (#94). Recommended: Claude-only, written into `PLAN_V2.md`, with a non-Anthropic checker
    added if a key ever arrives.
12. Finish the October PRs as `ENGINE_PLAN.md` section 6 says, content first.

### D. The ADA's Oral Health Topics

13. **The 59 topics as a coverage list.** 19 are already fact sources (antibiotic prophylaxis, hypertension,
    anticoagulants, diabetes, pregnancy, medical emergencies, hepatitis, HIV, tuberculosis, tobacco, methamphetamine,
    cannabis, xerostomia, antibiotic stewardship, periodontitis, oral-systemic health, cardiac devices, cancer therapies,
    oral analgesics). The other 40, by unit (high yield first, patient-education pages last):

    | Unit | Topics |
    | --- | --- |
    | U9 operative, cariology, materials | Caries Risk Assessment and Management; Fluoride: Topical and Systemic Supplements; Dental Sealants; Silver Diamine Fluoride; Amalgam; Materials for Direct Restorations; Materials for Indirect Restorations; Dental Erosion; Dental Curing Lights; Whitening; Bisphenol A |
    | U17 infection control | Infection Control and Sterilization; Dental Unit Waterlines; Occupational Safety and Health Administration (OSHA); Amalgam Separators and Waste Best Management; Latex Allergy (also U16) |
    | U14 anesthesia | Anesthesia and Sedation; Nitrous Oxide (some facts already) |
    | U6 radiology | X-Rays/Radiographs |
    | U5 oral pathology and medicine | Cancer (Head and Neck); Sjögren Disease; Celiac Disease; Hypophosphatasia and X-Linked Hypophosphatemia; Genetics and Oral Health; Salivary Diagnostics; Oral Piercing/Jewelry |
    | U16 medcx, U15 pharm, U13 OMS | Oncology Agents and MRONJ; Osteoporosis Medications and MRONJ (MRONJ has facts from other sources); Sleep Apnea (Obstructive); Aging and Dental Health |
    | U10 prosthodontics | Denture Care and Maintenance (and Materials for Indirect Restorations) |
    | U12 pediatrics | Athletic Mouth Protectors (with fluoride, sealants and SDF above) |
    | U2 nutrition, U19 community health | Nutrition and Oral Health; community water fluoridation (in the fluoride page) |
    | U18 profession | Forensic Dentistry and Anthropology |
    | Prevention items (CC52), a few each | Home Oral Care; Toothbrushes; Toothpastes; Dental Floss/Interdental Cleaners; Mouthrinse (Mouthwash); Chewing Gum |

    How to use them: a topic page is the coverage map and an ADA source (the JCNDE is an ADA agency), but each key still
    traces to the primary guideline, label or position paper the page summarizes, under the version JCNDE's update list
    names (finding 5). Quotes stay short, as in the fact records today.

### E. The ecosystem, for a hub that runs to October 2028

14. **The database has room:** 273 MB of the free plan's 500 MB on 2026-12-02, with the packing that starts about
    2026-12-19 still to come, and boards bounded at about 40 MB by T-13. Fine.
15. **No backup** ([site evaluation](2026-11-27-site-evaluation.md), section 1): boards will hold two years of a class's
    progress. A scheduled dump and one practice restore before boards has real users.
16. **A student's progress hangs on one stored value** (`sh_visitor_id`). Safari deletes a site's storage after 7 days
    without a visit unless it's on the home screen (`PLAN_V2.md`), which on a two-year hub studied in bursts will happen.
    T-13 keeps the review schedule on the server, but only for the same id. A recovery code in Settings and
    `navigator.storage.persist()` (site evaluation, section 1).
17. **Say plainly what it is.** Not affiliated with or endorsed by the ADA or the JCNDE; INBDE is their registered
    trademark; the questions and notes are original, written with AI from public sources and checked, not official
    (site evaluation, section 7). On the About page and the hub's Home.
18. **A handover page** (site evaluation, section 7): boards will outlast the courses that fund Sam's attention now.

## Proposed launch, after Review of Systems (Mock 2 is Thu Dec 10)

**A first release with one unit, live before spring term starts (Mon Jan 4, 2027),** earlier in the break if the art and
the checking go quickly. In order:

1. Merge `main` into `claude/boards-hub` (T-08's boards side, the inbox's T-09, T-10 and T-13 lines, `NEXT.md`).
2. medcx: rewrite some of #91's items to reasoning level, run stage 4b (two fresh checker passes on every changed item),
   merge, set `checked`; move the verified benchmark items into their units with new ids if they still pass the lint.
   That publishes about 60 to 70 questions and 8 case sets, with the pharm and medcx notes.
3. The format rule decision (finding 3), and its exemption or items, so CI passes with medcx published.
4. T-15, trimmed: the art (shown to Sam), `hubs.js` (`"exams": []` and the note), `sw.js`, the ranks' names, `review/`,
   the About page with the disclaimer (finding 17).
5. Then pharm's items (T-18) and perio (#87, then its items) in the weeks after, a unit a month from there.

Not at launch: T-12 (the engine's 1/2/4/7-day review works until it lands; aim for February), T-14 (once three units are
published), Chairside T-16 and T-17 (after three units: the arcades took about 1% of study minutes on past hubs, so the
bank and notes come first, as `BUILD_SPEC.md` 8.2 already ordered).

## Done when (Sam picks; unticked means not decided)

- [ ] Sam answers the questions below.
- [ ] The exam window: `config.EXAM_NOTE`, the hub note, `DECISIONS.md` and the storage plan's page-down date say
      August to October 2028 (finding 1).
- [ ] ADEX wording out of PR #70's title, the engine task's Goal and #91's items; the fact records' `exam` tags dropped as
      they're next edited (finding 2).
- [ ] The format rule for boards decided and in `tools/ci/smoke.js` and the rule notes (finding 3).
- [ ] A share of reasoning-level items set in `BUILD_SPEC.md` 4.3 and the lint, and #91 meets it (finding 4).
- [ ] An image record format and the first openly licensed radiographs before U5 and U6 (finding 6).
- [ ] The unit order and release dates in `BUILD_SPEC.md` 8.3 re-based on the window, with U17-U19 earlier (findings 7-9).
- [ ] The pipeline decided and written into `PLAN_V2.md` and `NEXT.md` (finding 11).
- [ ] The ADA topics table in `docs/boards/research/` on the branch, each topic with its unit, CC and primary source to
      read (finding 13).
- [ ] The launch steps above, each in its own PR; the hub live.
- [ ] A backup and a recovery code before or soon after launch (findings 15, 16): the site evaluation's boxes.

## Questions for Sam

1. **Launch:** a first release with medcx (about 60 to 70 checked questions, 8 cases) and the pharm and medcx notes,
   live before Jan 4, then a unit a month? Or wait for pharm and perio too (late January or February)?
2. **Formats:** boards uses only the INBDE's formats (three to five options, one best answer, "which statement is true"
   allowed) and CI exempts it from the true/false, two-statement and numbered-statement minimums? Or boards keeps them,
   as Review of Systems did?
3. **Exam window:** show "INBDE · Aug-Oct 2028 (expected)" and keep the page up through October 2028?
4. **Order:** bring infection control, ethics and practice management, and biostatistics and community health
   (U17-U19) forward to the spring and summer of 2027?
5. **Pipeline:** Claude-only as the standing mode, or is Codex coming back?
6. **Chairside:** after three units are published (about spring 2027), not at launch?
7. **Spring courses:** which courses does the class take from January? The unit order follows them where it can
   (`BUILD_SPEC.md` 10, question 1, still open).

## Log

- 2026-12-05: written from the audit Sam asked for (Claude Code). Read: the branch's plan, decisions, engine plan, build
  spec and INBDE research, every open boards PR, the tasks and inbox on `main`, the Drive "Boards" folder, UAB's 2026-27
  calendar, the candidate guide's item formats (p. 12) and the ADA's Oral Health Topics index.

## Outcome
