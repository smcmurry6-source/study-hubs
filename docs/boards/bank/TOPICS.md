# The topic map: what each new question should cover

Bootcamp's counts say how many questions a subject gets. This says which ones to write. Sam asked on December 29, 2026: "Is
there anything that can better guide the specific content we make questions on?"

## The sources, in order

1. **[Foundation Knowledge for the General Dentist](https://jcnde.ada.org/-/media/project/ada-organization/ada/jcnde/files/foundation_knowledge_general_dentist.pdf)**
   (JCNDE, 2018). It splits the ten FK areas into 41 numbered subtopics with examples, and says it is meant to help people
   develop exam questions. Our questions carry only the area, so the gaps inside one were invisible. Its examples aren't a
   complete list.
2. **The 56 clinical content areas** ([reference](../research/inbde.md)): what a dentist does with that knowledge.
3. **[The ADA's Oral Health Topics](../research/ada-oral-health-topics.md)**: 59 everyday topics mapped to units.
4. **The guideline versions the exam has adopted** ([reference](../research/inbde.md), section 1.8).
5. **The official sample questions**, for style and depth only.

Not used: students' past course results or materials (Sam, 2026-12-29), prep companies' questions, recalled exam items.

## A row is a decision, not a topic

"Epinephrine" is a topic. "Choose a safe dose for a patient with unstable heart disease" is a decision. QB-04 builds
`src/boards/topics.json`, one row a decision:

| Field | What goes in it |
|---|---|
| `id`, `decision` | A permanent id and one line: the finding, and what it changes |
| `fks`, `cc`, `unit` | Its FK subtopic (`4.1`), one CC, and the unit that writes it |
| `seen` | How often a general dentist meets it: 1 rare, 2 sometimes, 3 weekly |
| `harm` | What a mistake costs: 1 little, 2 a failed treatment, 3 injury or death |
| `inOutline` | 1 when a source above names it, 0 when it's our judgment |
| `items` | The passed questions that already test it |
| `want` | How many it should have: 1 to 3, each with a different finding |

**Write first** the rows with the highest `seen + harm + inOutline` and the fewest `items`. Ties go to the thinnest CC, then
the thinnest FK. A row with no one to write it, or no primary source, is listed as such, not skipped.

The scores are the agent's judgment. Say so in the report. Sam, or a dentist Sam asks, can change any of them.

## First pass: where the holes are

Counted December 29, 2026 over the 1,717 passed questions. "Leads" are questions whose stem, answer or concept uses one of a
few keywords for the subtopic; "tagged" are the ones among them with that FK as the primary tag. **These are leads, not
coverage**: a keyword can hit a question about something else or miss a good one. QB-04 reads the questions and replaces this table.

| Subtopic | In short | Leads | Tagged | First unit |
|---|---|---:|---:|---|
| 1.1 | Cells, tissues, teeth and mouth structures | 270 | 122 | anat |
| 1.2 | Membranes and nerve signals, how local anesthetics work | 18 | 10 | physio, anes |
| 1.3 | Signals between cells | 27 | 10 | physio |
| 1.4 | Energy metabolism, insulin | 19 | 13 | physio |
| 1.5 | DNA, RNA and enzymes | 13 | 2 | gpath |
| 1.6 | Cell growth and death, cancer biology | **6** | 0 | gpath |
| 1.7 | Nutrition, reflux, osteoporosis | 9 | 5 | physio |
| 1.8 | Fluid balance and feedback control | 9 | 3 | physio |
| 2.1 | Blood gases and blood chemistry | **8** | 0 | gpath, physio |
| 2.2 | Pressure change: altitude and diving | **0** | 0 | physio |
| 2.3 | Enamel and dentin: pH, erosion, wear | **8** | 3 | oper |
| 2.4 | Force and trauma | 29 | 0 | oms, endo |
| 2.5 | Ergonomics and injury to the dentist | **2** | 0 | prof |
| 3.1 | Radiation | 30 | 16 | rad |
| 3.2 | Dental materials | 153 | 86 | oper, pros |
| 3.3 | Lasers | **3** | 1 | oper, rad |
| 4.1 | Inherited disease | 11 | 5 | gpath, opath |
| 4.2 | Congenital and developmental conditions | 28 | 5 | gpath, ortho |
| 5.1 | Immunity and autoimmunity | 16 | 9 | opath |
| 5.2 | Immune cells and antibodies | 113 | 25 | micro |
| 5.3 | Vaccines and defense against microbes | **6** | 0 | micro |
| 6.1 | Cell injury | 24 | 16 | gpath |
| 6.2 | Inflammation and its mediators | 27 | 7 | gpath |
| 6.3 | Platelets, clotting, atherosclerosis | 34 | 19 | gpath |
| 6.4 | Systemic disease and dental care | 66 | 29 | medcx |
| 6.5 | Diabetes, thyroid and other metabolic disease | 33 | 9 | medcx |
| 7.1 | Pathogens and resistance | 72 | 46 | micro |
| 7.2 | Prevention and precautions | 67 | 28 | infect, pubh |
| 7.3 | Normal mouth flora and what disturbs it | **1** | 1 | micro |
| 8.1 | How drugs act and move through the body | 105 | 53 | pharm |
| 8.2 | Evidence and approval of drugs | 23 | 0 | pharm |
| 9.1 | Culture and beliefs | 13 | 10 | prof |
| 9.2 | Communicating across ages and needs | 14 | 9 | prof, peds |
| 9.3 | Fear, anxiety and pain | 16 | 9 | anes, prof |
| 9.4 | Health behavior and communities | 14 | 3 | pubh |
| 9.5 | Ethics in choosing care | 46 | 42 | prof |
| 10.1 | Graphs and calculations | 84 | 3 | pubh, pharm |
| 10.2 | Risk and test statistics | 36 | 17 | pubh |
| 10.3 | Searching evidence, PICO, health records | 14 | 6 | pubh |
| 10.4 | Health informatics | **2** | 2 | pubh |
| 10.5 | Study design and causation | 37 | 29 | pubh |

Bold rows have eight leads or fewer: start there. One or two good questions may be enough for a rare topic such as 2.2.
Ergonomics (2.5) has a page of examples in the official document and almost nothing here.
