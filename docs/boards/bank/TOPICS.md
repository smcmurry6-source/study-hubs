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

"Epinephrine" is a topic. "Choose a safe dose for a patient with unstable heart disease" is a decision.
**The map is `src/boards/topics.json`** (QB-04, December 30, 2026), one row a decision. It is an authoring file and never published:

| Field | What goes in it |
|---|---|
| `id`, `decision` | A permanent id (`t-endo-012`) and one line: the finding, and what it changes. An id is never reused; gaps in the numbers are rows merged before the map was published |
| `fks`, `cc`, `unit` | Its FK subtopic (`4.1`), one CC, and the unit that writes it |
| `seen` | How often a general dentist meets it: 1 rare, 2 sometimes, 3 weekly |
| `harm` | What a mistake costs: 1 little, 2 a failed treatment, 3 injury or death |
| `inOutline`, `named` | 1 when a source above names it, and which one; 0 when it's our judgment |
| `items` | The passed questions that already test it. Each question is on one row |
| `want` | How many it should have: 1 to 3, each with a different finding. An **open slot** is `want` less `items` |
| `twist` | What the next question turns on, so it doesn't repeat the one we have |
| `facts`, `src`, `gap` | The fact records that support it, or the primary source to open, or `gap` when we know of none |
| `img`, `case`, `reserve` | 1 when reading an image is the task; the linked case (A to H) it belongs to; 1 for a true but rare decision, written last |

**Write first** the rows with the highest `seen + harm + inOutline` and the fewest `items`. Ties go to the thinnest CC, then
the thinnest FK. Reserve rows come last.

The scores are the agent's judgment. Sam, or a dentist Sam asks, can change any of them.

## Using it

```sh
node tools/boards/topic-map.mjs               # check the map, then the counts by unit, subtopic, task and ADA topic
node tools/boards/topic-map.mjs --unit endo   # one unit's open decisions, best first
node tools/boards/topic-map.mjs --case A      # one linked case's decisions
node tools/boards/topic-map.mjs --id t-endo-012
```

- **Take the top of your unit's list**, then lean toward the exam's thin areas ([COVERAGE](COVERAGE.md#exam-targets)): picking by score alone
  gives too much FK1 and FK6.
- **Open the source before you write.** A row with `facts` rests on checked records, though some support only part of it. A `src` was named from
  memory and nobody has opened it. If it doesn't say what the row says, fix or drop the row.
- **Check the neighbors.** Search the map for the decision first. The other unit's row may be the same idea in other words.
- **Keep it true in the same PR.** Add each published question's ID to its row, and take a retired one off. CI fails when a passed
  question isn't on the map. A new decision takes the unit's next free number.
- **Don't write a row just because it's open.** If it can't be a fair question, say why in the report and lower `want`.

## Where the holes are

Counted on December 30, 2026 by reading every passed question and placing it on a decision (1,731 since the near-repeats came out). This replaces the first pass, which counted keywords.
Bold means five questions or fewer.

| Subtopic | In short | Decisions | Questions | Not tested yet | Open slots |
|---|---|---:|---:|---:|---:|
| 1.1 | Cells, tissues, teeth and mouth structures | 123 | 164 | 9 | 25 |
| 1.2 | Membranes and nerve signals, how local anesthetics work | 59 | 78 | 10 | 17 |
| 1.3 | Signals between cells | 6 | 11 | 0 | 0 |
| 1.4 | Energy metabolism, insulin | 6 | 12 | 0 | 0 |
| 1.5 | DNA, RNA and enzymes | 5 | **0** | 5 | 3 |
| 1.6 | Cell growth and death, cancer biology | 14 | **2** | 12 | 9 |
| 1.7 | Nutrition, reflux, osteoporosis | 9 | 12 | 1 | 4 |
| 1.8 | Fluid balance and feedback control | 24 | 19 | 8 | 13 |
| 2.1 | Blood gases and blood chemistry | 34 | 15 | 24 | 29 |
| 2.2 | Pressure change: altitude and diving | 6 | **4** | 5 | 6 |
| 2.3 | Enamel and dentin: pH, erosion, wear | 27 | 21 | 12 | 16 |
| 2.4 | Force and trauma | 45 | 44 | 16 | 28 |
| 2.5 | Ergonomics and injury to the dentist | 8 | **0** | 8 | 8 |
| 3.1 | Radiation | 53 | 68 | 14 | 19 |
| 3.2 | Dental materials | 106 | 132 | 11 | 22 |
| 3.3 | Lasers | 7 | **0** | 7 | 8 |
| 4.1 | Inherited disease | 71 | 23 | 54 | 47 |
| 4.2 | Congenital and developmental conditions | 100 | 74 | 49 | 56 |
| 5.1 | Immunity and autoimmunity | 84 | 58 | 50 | 55 |
| 5.2 | Immune cells and antibodies | 26 | 22 | 14 | 18 |
| 5.3 | Vaccines and defense against microbes | 16 | 7 | 11 | 15 |
| 6.1 | Cell injury | 128 | 183 | 18 | 37 |
| 6.2 | Inflammation and its mediators | 35 | 54 | 2 | 8 |
| 6.3 | Platelets, clotting, atherosclerosis | 33 | 33 | 11 | 22 |
| 6.4 | Systemic disease and dental care | 44 | 63 | 8 | 14 |
| 6.5 | Diabetes, thyroid and other metabolic disease | 14 | 14 | 6 | 8 |
| 7.1 | Pathogens and resistance | 85 | 90 | 24 | 35 |
| 7.2 | Prevention and precautions | 93 | 108 | 18 | 24 |
| 7.3 | Normal mouth flora and what disturbs it | 9 | 9 | 3 | 5 |
| 8.1 | How drugs act and move through the body | 135 | 137 | 50 | 69 |
| 8.2 | Evidence and approval of drugs | 17 | **4** | 14 | 14 |
| 9.1 | Culture and beliefs | 10 | **4** | 8 | 9 |
| 9.2 | Communicating across ages and needs | 27 | 26 | 13 | 14 |
| 9.3 | Fear, anxiety and pain | 18 | 10 | 10 | 11 |
| 9.4 | Health behavior and communities | 18 | 11 | 10 | 12 |
| 9.5 | Ethics in choosing care | 126 | 103 | 56 | 71 |
| 10.1 | Graphs and calculations | 33 | 17 | 23 | 26 |
| 10.2 | Risk and test statistics | 49 | 50 | 14 | 17 |
| 10.3 | Searching evidence, PICO, health records | 16 | **5** | 12 | 14 |
| 10.4 | Health informatics | 28 | 8 | 21 | 22 |
| 10.5 | Study design and causation | 56 | 36 | 33 | 35 |

- **Nothing yet:** gene and enzyme basics (1.5), ergonomics (2.5) and lasers (3.3). Each has open decisions now.
- **Heavy already:** cell injury (6.1), dental materials (3.2), drugs (8.1) and teeth and mouth structures (1.1).
- **These are one reader's calls.** They differ from the questions' own FK tags for 636 of 1,748 questions and from the CC tags for 931.
  A tag is still what the exam builder uses, and no tag was changed ([report](reports/QB-04.md#tags-and-reading-disagree)).
