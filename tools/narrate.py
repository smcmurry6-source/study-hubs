"""Narrate a hub's lecture notes with Kokoro: audio/<lecture>-full.mp3 (As taught), audio/<lecture>-plain.mp3 (Plain English)
and, on a hub on the engine, audio/<lecture>-hy.mp3 (High yield).

The rule (vault/rules/text-and-audio-never-drift.md): change a lecture's notes at any level and regenerate that
level's mp3 in the same PR. High yield is rebuilt from the notes, predicted topics, hints and questions
(tools/hub-next/high-yield.mjs), so it changes when they do: the smoke lint names a lecture whose High yield changed since
its mp3, and tools/hub-next/build.mjs offers the recording to the page only while it matches. Kokoro installs itself the first time it's missing (tools/kokoro-setup.sh: kokoro-onnx,
soundfile and the model files in /tmp/kokoro, or $KOKORO_DIR; vault/how-to/narrate-with-kokoro.md). Hard words use tools/podcast/lexicon.json, the same lexicon as Timmy Time.

A hub on the engine (its notes are hubs/<hub>/content/notes.json: full, plain and hy; name the hub, or the file):
  python3 tools/narrate.py <hub>                                       every lecture, all three levels (skips existing files)
  python3 tools/narrate.py <hub> --lec dmpharm --level full --force
  python3 tools/narrate.py <hub> --text --lec dmpharm                  print the spoken text, no audio
  python3 tools/narrate.py <hub> --jobs 4                              lectures in parallel processes
  python3 tools/narrate.py <hub> --level hy --lec dmpharm --force      High yield again, after it changed;
                                                                      then node tools/hub-next/build.mjs --hub <hub>
  python3 tools/narrate.py <hub> --level guide --force                 a professor's study guide (study.json's guide):
                                                                      audio/guide.mp3, then the build again
An old single-file hub (its notes are in its page): the same, with hubs/<hub>/index.html in place of <hub>.

It reads notes.json (full, plain and hy), or an old hub's `var READINGS = {...};` and `var READINGS_PLAIN = {...};`
lines (one JSON object each) or READINGS['<id>'] = `...`; template-literal blocks, turns the HTML
into spoken text (the "What's tested" box, headings with a pause, paragraphs, list items, and each table row read as
"first cell: header, cell; ..."), and writes a 24 kHz mono 64 kbps mp3 like the hubs' existing narration, and beside it
<lecture>-<level>.words.json, when each word of the notes is spoken (Kokoro's own timings), for the redesign's Follow along
(tools/narration_words.py makes the same file for an mp3 made any other way), with "h", which text it was made from
(text_hash()).
"""
import argparse, hashlib, html, json, os, re, subprocess, sys, tempfile
from html.parser import HTMLParser

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "podcast"))
SR = 24000

# symbols and shorthand read aloud (applied before phonemizing; whole tokens where it matters)
SAY = [
    (r"→", " leads to "), (r"←", " comes from "), (r"↑", " up "), (r"↓", " down "), (r"↔", " versus "),
    (r"≥", " at least "), (r"≤", " at most "), (r">=", " at least "), (r"<=", " at most "),
    (r"(?<=\d)\s*-\s*(?=\d)", " to "), (r"(?<=\d)\s*–\s*(?=\d)", " to "), (r"±", " plus or minus "),
    (r"×", " times "), (r"~\s*(?=\d)", "about "), (r"≈", " about "), (r"(?<=\d)\s*%", " percent"),
    (r"\bmg/dL\b", "milligrams per deciliter"), (r"\bmmol/L\b", "millimoles per liter"), (r"\bmEq/L\b", "milliequivalents per liter"),
    (r"\b(third|sixth|ninth|twelfth|to the \d+)\s*/\s*L\b", r"\1 per liter"), (r"(?<=\d)\s*/\s*µL\b", " per microliter"),
    (r"\bmIU/L\b", "milli-international units per liter"), (r"\bpg/mL\b", "picograms per milliliter"), (r"\bng/dL\b", "nanograms per deciliter"),
    (r"\bvs\.?(?=\s)", "versus"), (r"\be\.g\.", "for example"), (r"\bi\.e\.", "that is"), (r"\betc\.", "and so on"),
    (r"\bHbA1c\b", "H b A one c"), (r"\bA1c\b", "A one c"), (r"\bCa2\+", "calcium"), (r"\bK\+", "potassium"), (r"\bNa\+", "sodium"),
    (r"\bT3\b", "T three"), (r"\bT4\b", "T four"), (r"\bGLP-1\b", "G L P one"), (r"\bDPP-4\b", "D P P four"), (r"\bSGLT2\b", "S G L T two"),
    (r"\bGLUT2\b", "glute two"), (r"\bGLUT4\b", "glute four"), (r"\bIGF-1\b", "I G F one"), (r"\bMEN ?1\b", "men one"), (r"\bMEN ?2A?\b", "men two"),
    (r"\b5-alpha\b", "five alpha"), (r"\b5α\b", "five alpha"), (r"α", "alpha "), (r"β", "beta "), (r"γ", "gamma "), (r"δ", "delta "),
    (r"&", " and "), (r"\s/\s", " or "), (r"\+/-", " plus or minus "), (r"\s·\s", ", "),
    # rating marks in tables (+++ / ++ / + / −) when they stand alone, not "Ca2+" or a negative number
    (r"(?<![\w+])\+\+\+(?![\w+])", " three plus "), (r"(?<![\w+])\+\+(?![\w+])", " two plus "),
    (r"(?<![\w+])\+(?![\w+])", " plus "), (r"(?<![\w−])−(?![\w−])", " minus "),
    # prescription shorthand (espeak reads "qid" as "kid", "IL-1" as "ill one")
    (r"\b1\s*mg\b", "1 milligram"), (r"(?<=\d)\s*mg\b", " milligrams"), (r"\bq(\d+)h\b", r"every \1 hours"),
    (r"\bpo\b", "P O"), (r"\bqd\b", "Q D"), (r"\bbid\b", "B I D"), (r"\btid\b", "T I D"), (r"\bqid\b", "Q I D"),
    (r"\bIL-1\b", "I L one"),
    # the World Health Organization (case-sensitive, so "who" stays a word)
    (r"\bWHO\b", "W H O"),
]


# What board notes write that SAY doesn't cover (2027-01-01, the boards hub): units, Roman numerals, comparisons, fractions
# and formulas. Run before SAY, by say() below. Acronyms read letter by letter are in tools/podcast/lexicon.json (_letters).
UNIT = {"mm": "millimeter", "cm": "centimeter", "µm": "micrometer", "μm": "micrometer", "nm": "nanometer", "kg": "kilogram", "g": "gram",
        "mcg": "microgram", "µg": "microgram", "mL": "milliliter", "L": "liter", "h": "hour", "s": "second", "min": "minute", "MPa": "megapascal",
        "Da": "dalton", "kV": "kilovolt", "keV": "kilo-electron-volt", "MeV": "mega-electron-volt", "J": "joule", "W": "watt"}
PER = {"kg": "kilogram", "lb": "pound", "L": "liter", "mL": "milliliter", "dL": "deciliter", "µL": "microliter", "min": "minute", "minute": "minute", "day": "day", "beat": "beat",
       "mm³": "cubic millimeter", "mm3": "cubic millimeter", "mm": "millimeter", "cm2": "square centimeter", "cm²": "square centimeter"}
ROMAN = {"I": "one", "II": "two", "III": "three", "IV": "four", "V": "five", "VI": "six", "VII": "seven", "VIII": "eight", "IX": "nine", "X": "ten",
         "XI": "eleven", "XII": "twelve", "XIII": "thirteen", "XVII": "seventeen"}
NUMBERED = r"(?:class(?:es)?|types?|stages?|grades?|ASA|ADA|CN|nerves?|schedule|factor|division|posterior|anterior|through|classes:|class,)"   # what a lone I or V counts


def roman(t):
    """Class II -> class two, CN VII -> cranial nerve seven. A lone I, V, X or IV is a number only where it counts something:
    "I" is also a pronoun, "IV" intravenous and "X" a code."""
    t = re.sub(r"\bCN (?=[IVX]+\b)", "cranial nerve ", t)
    t = re.sub(r"\b(IM(?: or |/))IV\b|\bIV\b(?= (?:antibiotic|lipid|methylene|antiresorptive|bisphosphonate|sedation|fluid|dextrose|access|infusion|line))",
               lambda m: (m.group(1) or "") + "intravenous", t)
    t = re.sub(r"(?<=[IVX])\s*[-–]\s*(?=[IVX]+\b)", " to ", t)
    t = re.sub(r"\b(?:XVII|XIII|XII|XI|IX|VIII|VII|VI|IV|III|II)\b", lambda m: ROMAN[m.group(0)], t)
    num = r"(?:two|three|four|five|six|seven|eight|nine)"
    t = re.sub(r"(?<![\w.])([IVX])\b(?![-.]?\w)(?=(?:,? (?:or|and|to|through|>)|,) " + num + r"\b)", lambda m: ROMAN[m.group(1)], t)
    t = re.sub(r"(?i:(?<![\w])(" + NUMBERED + r") )([IV])\b(?![-²']?\w)", lambda m: m.group(1) + " " + ROMAN[m.group(2)], t)
    t = re.sub(r"\A([IV])(?=:| or )", lambda m: ROMAN[m.group(1)], t)                                # a table row's label
    t = re.sub(r"\b(nerve|nine,|nine and|nine or) X\b", r"\1 ten", t)
    t = re.sub(r"(?<![\w.])V(?= to )", "five", t)
    return t


# A word said one way as a noun and another as a verb (use, record). espeak takes most for nouns, so a verb (or the adjective
# "present") is written with its last letter a capital, which tools/podcast/lexicon.json's _exact gives its own sound;
# the words the page shows are untouched.
VERB_AFTER = r"(?:to|can|can't|cannot|may|might|must|should|shouldn't|could|will|would|do|does|don't|doesn't|not|then|also|always|never|still|already|so|and|or|but|you|they|we|who|patients|dentists|clinicians|often|only|instead|significantly)"
VERBS = [(r"(?i:(?<![\w-])(" + VERB_AFTER + r",? |(?:when|if|once|before|after)[^.;:,]*, )|(\A|[.;:?] |\) |, (?=\w+ (?:the|a|an|it|your|only|no|one|two)\b)))([Uu])se\b(?! or meaning| disorder|:|,)", "usE"),
         (r"(?<![\w-])(?i:(?<!numbers and )(?<!\. )(?<!; )(?<!; )(?<!other )(?<!common )(?<!main )(?<!best )(?<!clinical )(?<!label )(?<!more ))\b(uses)\b(?= (?!and disclosures)\w| \d)", "useS")]


def heteronyms(t):
    pat, word = VERBS[0]
    t = re.sub(pat, lambda m: (m.group(1) or m.group(2) or "") + m.group(3) + "sE", t)
    pat, word = VERBS[1]
    t = re.sub(pat, word, t)
    t = re.sub(r"\b(that|both|\w+(?:ories|tions|rceps|sites|dren|sures)|[Cc]ells|Autoclaves) use(?= (?!(?:disorder|of|and|in|for)\b)\w)|\b(liver|caregiver|gingivitis), use\b",
               lambda m: (m.group(1) + " usE") if m.group(1) else m.group(2) + ", usE", t)
    t = re.sub(r"\busE(?= as graft)", "use", t); t = re.sub(r"\bUsE(?= longer)", "Use", t)
    t = re.sub(r"(?<=, )record(?= (?:bilateral|surface))", "recorD", t)
    rest = r"(?= (?:the|a|an|it|its|how|what|that|probing|recession|consciousness|every|each|each|any|both|all)\b)"
    t = re.sub(r"\b([Rr])ecord" + rest, r"\1ecorD", t); t = re.sub(r"\brecords" + rest, "recordS", t)
    t = re.sub(r"\b([Ee])stimates(?= (?:the|how|what|progression|risk)\b)", r"\1stimateS", t)
    t = re.sub(r"(?<!an )(?<!the )(?<!no )(?<!any )(?<!this )\bincrease(?= (?!in\b|of\b)\w)", "increasE", t)
    t = re.sub(r"(?<=\w )increases(?= (?!in\b|of\b)[\w])", "increaseS", t)
    t = re.sub(r"\bpermits(?= (?!and|for|or)\w|,)", "permitS", t)
    t = re.sub(r"(?<=and )contracts(?= during)", "contractS", t); t = re.sub(r"(?<=[a-z]s )conduct\b", "conducT", t)
    t = re.sub(r"\bconflicts(?= on\b)", "conflictS", t); t = re.sub(r"(?<=ements )conflict\b", "conflicT", t)
    t = re.sub(r"(?:(?<=\A)|(?<=[.:] ))([Ss])eparate(?= (?:the|how|what)\b)", r"\1eparatE", t); t = re.sub(r"(?<=damage, )separate(?= the)|(?<=factors )separate\b(?=\.)", "separatE", t)
    t = re.sub(r"(?<=still )present\b", "presenT", t); t = re.sub(r"\b([Ss])uspect(?= (?!\b(?:is|was)\b)\w)", r"\1uspecT", t)
    t = re.sub(r"(?<=\()extract(?=,)", "extracT", t); t = re.sub(r"(?<=or )exploit\b", "exploiT", t)
    t = re.sub(r"(?<=gingiva )tears\b", "tearS", t); t = re.sub(r"(?<=and )tear(?= the)", "teaR", t)
    return t


def unit(m):
    n, u = m.group("n"), m.group("u")
    one = n == "1" or m.group("a")     # "1 mm", "a 2 mm increment"
    return (m.group("a") or "") + n + " " + UNIT[u] + ("" if one else "s")


def say(t):
    """Notes text -> what is spoken."""
    t = t.replace("’", "'").replace("μ", "µ")
    t = re.sub(r"~\s*(?=\d)", "about ", t); t = re.sub(r"(?<=[a-z])\+(?=[a-z])", " plus ", t); t = re.sub(r"\bper µL\b", "per microliter", t)
    t = re.sub(r"\bHbA1c\b", "hemoglobin A1C", t)
    t = re.sub(r"\b1-800-QUIT-NOW\b", "1 800 quit now", t)
    t = re.sub(r"\bG\.\s?V\. ?Black", "G V Black", t); t = t.replace("B.E. F.A.S.T.", "be fast")
    t = re.sub(r"(?<![\w.])([A-Z])\. (?=[a-z]{5,})", r"\1 ", t)                                     # S. mutans
    t = re.sub(r"\bCL/P\b", "cleft lip with or without cleft palate", t)
    t = re.sub(r"\bNaF\b", "sodium fluoride", t); t = re.sub(r"\bHCl\b", "hydrochloric acid", t); t = re.sub(r"\bNAD\+", "NAD plus", t)
    t = re.sub(r"\bI²", "I squared", t); t = re.sub(r"\bLR\+", "positive LR", t); t = re.sub(r"\bLR-(?!\w)", "negative LR", t)
    t = re.sub(r"\b(\d)\.([A-F])\b", r"\1 \2", t); t = re.sub(r"(\d{4})-(?=(?:March|July|August)\b)", r"\1 through ", t)
    # fractions, blood pressures, formulas
    t = re.sub(r"(?<=\d):(?=\d)", " to ", t)                                                          # 1:100,000
    t = re.sub(r"(?<=[A-Z])-(?=\d)", " ", t)                                                          # MMP-8, not "minus eight"
    t = re.sub(r"(?<=\d)( percent)?\s*[–](?=\d)", lambda m: (m.group(1) or "") + " to ", t)
    t = re.sub(r"(?<![\d/])2/3(?![\d/])", "two thirds", t); t = re.sub(r"(?<![\d/])1/3(?![\d/])", "one third", t)
    t = re.sub(r"(?<![\d/])(\d{2,3})/(\d{2,3})(?![\d/])", r"\1 over \2", t)
    t = re.sub(r"(?<![\d/])(\d)/(\d{2})(?![\d/])", r"\1 of \2", t)
    t = re.sub(r"\bad ?/ ?bc\b", "A D over B C", t)
    t = re.sub(r"(?<=[\])])(?: / ?| ?/ )(?=[\w(])|(?<=[\])])/(?=[\d(])|(?<=[\w%]) ?/ ?(?=\()|(?<=\b1)/(?=[A-Z])|(?<=\b[A-Z])/(?=\d\b)", " over ", t)
    t = re.sub(r"[^.;]*=[^;]*", lambda m: re.sub(r"(?<=[\w)%\]]) x (?=\w)", " times ", re.sub(r" / ", " over ", m.group(0))), t)      # RR = a / b
    t = t.replace("+/X/Y", "plus, X, Y").replace("H/U/µ", "H, U, mu"); t = re.sub(r"\bCo-Cr\b", "cobalt-chrome", t)
    if re.search(r"=|Formula|\(1 - |1 - ", t): t = re.sub(r"(?<=[\w)]) - (?=[\w(])", " minus ", t)
    t = re.sub(r"(?<=\d) x (?=\d)", " times ", t); t = re.sub(r"\b2x2\b", "two by two", t); t = re.sub(r"(?<=\d)x\b", " times", t)
    t = re.sub(r">\s*(?=\d)", " more than ", t); t = re.sub(r"<\s*(?=\d)", " less than ", t)
    t = re.sub(r"\s>\s", ", then ", t) if re.search(r"Type I > |buccal >", t) else re.sub(r"\s>\s", " more than ", t)
    t = re.sub(r"\s<\s", ", then ", t)
    t = re.sub(r"(?<=\d)\+(?= sites?\b)", " or more", t); t = re.sub(r"\b([5-9]\d)\+(?!\w)", r"\1 and older", t)
    # units: "N mg/kg", "N mm", "/mm³"
    t = re.sub(r"\bmIU/mL\b", "milli-international units per milliliter", t)
    t = re.sub(r"(?<=\d)\s*mg(?=/)", " milligrams", t); t = re.sub(r"\bmg(?=/(?:mL|L|kg|dL)\b)", "milligrams", t)
    t = re.sub(r"(?<=\d)\s*mm ?Hg\b", " millimeters of mercury", t)
    t = re.sub(r"(?<=\d)\s*ppm\b", " parts per million", t)
    t = re.sub(r"(?P<a>\b(?:[Aa]|[Ee]ach|[Ee]very|one) )?(?P<n>\d[\d,.]*)\s*(?P<u>" + "|".join(sorted(UNIT, key=len, reverse=True)) + r")(?![\w²³'-]|:\w)", unit, t)
    t = re.sub(r"(?<=\d)-(mm|cm|µm|nm|kg|mL)\b", lambda m: " " + UNIT[m.group(1)], t)                 # a 1-µm particle
    t = re.sub(r"(?<=[\w])/(" + "|".join(sorted(PER, key=len, reverse=True)) + r")(?![\w²³])", lambda m: " per " + PER[m.group(1)], t)
    t = re.sub(r"(?<=\d)\s*mm[2²](?!\w)", " square millimeters", t); t = re.sub(r"\bµm\b", "micrometers", t)
    t = re.sub(r"(?<=\d)\s?°(?!\s?C)", " degrees", t); t = re.sub(r"(?<!\d)% (?=of)", "percent ", t)
    t = re.sub(r"(?<=\d) per (\w)", r" per \1", t)
    t = roman(t)
    t = re.sub(r"\band/or\b", "and or", t); t = re.sub(r"/-(?=\d)", " and ", t)
    t = re.sub(r"(?<=[\w'.)])/(?=[\w(])", ", ", t)                                                # taste/touch, ACC/AHA
    t = re.sub(r"\bwk (?=\d)", "week ", t); t = re.sub(r"\b([35]0)S\b", r"\1 S", t); t = re.sub(r"\b9s\b", "nines", t); t = re.sub(r"(?i)\bSpPIn\b", "spin", t); t = re.sub(r"(?i)\bSnNOut\b", "snout", t)
    for pat, rep in SAY: t = re.sub(pat, rep, t)
    t = re.sub(r"\bat\s+at (least|most)\b", r"at \1", t)
    return heteronyms(t)


POWER = {"3": "third", "6": "sixth", "9": "ninth", "12": "twelfth"}


class Spoken(HTMLParser):
    """HTML notes -> a list of ('text', s) and ('pause', seconds) items."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.items, self.buf, self.stack = [], [], []
        self.sbuf = []    # the same text as the page shows it, where it's read differently (High yield's topic numbers)
        self.table, self.row, self.cell, self.head = None, None, None, []
        self.in_tested = False
        self.shown = []   # for each "text" item, the words as the page shows them (tools/narration_words.py)

    def flush(self, pause=0.45):
        t = " ".join("".join(self.buf).split())
        s = " ".join("".join(self.sbuf).split())
        self.buf, self.sbuf = [], []
        if t:
            self.shown.append(s)
            if t[-1] not in ".?!:;": t += "."
            self.items.append(("text", t))
            self.items.append(("pause", pause))

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "div" and "tested" in (a.get("class") or ""): self.in_tested = True
        if tag in ("p", "li", "h2", "h4", "h3", "h5", "blockquote", "dt", "dd") and self.table is None: self.flush()
        if tag == "table": self.flush(); self.table, self.head = [], []
        elif tag == "tr" and self.table is not None: self.row = []
        elif tag in ("td", "th", "caption") and self.table is not None: self.cell = []
        elif tag == "br": self.buf.append(" "); self.sbuf.append(" ")
        # <span data-say="Lecture 17">L17</span>: the attribute is spoken, the text inside is what the page shows (the study guide's headings)
        if tag == "span" and a.get("data-say") and self.table is None: self.buf.append(a["data-say"]); self.stack.append("say"); return
        self.stack.append(tag if not (tag == "span" and "hy-n" in (a.get("class") or "")) else "hy-n")

    def handle_endtag(self, tag):
        if self.stack and (self.stack[-1] == tag or (tag == "span" and self.stack[-1] in ("hy-n", "say"))): self.stack.pop()
        if self.table is not None:
            if tag == "caption" and self.cell is not None:   # a table's title, read before its rows
                t = " ".join("".join(self.cell).split()); self.cell = None
                if t: self.shown.append(t); self.items += [("text", t if t[-1] in ".?!:;" else t + "."), ("pause", 0.45)]
            elif tag in ("td", "th") and self.cell is not None:
                self.row.append(" ".join("".join(self.cell).split())); self.cell = None
            elif tag == "tr" and self.row is not None:
                if not self.head and ("th" in self.stack or self._row_is_head): self.head = self.row
                else: self.table.append(self.row)
                self.row = None; self._row_is_head = False
            elif tag == "table":
                for r in self.table:
                    if not r: continue
                    parts = [r[0]]
                    for i, c in enumerate(r[1:], 1):
                        if not c: continue
                        h = self.head[i] if i < len(self.head) else ""
                        parts.append((h + ", " + c) if h else c)
                    t = parts[0] + ": " + "; ".join(parts[1:]) if len(parts) > 1 else parts[0]
                    self.shown.append(" ".join(c for c in r if c))
                    self.items.append(("text", t.rstrip(".") + "."))
                    self.items.append(("pause", 0.35))
                self.table = None
            return
        if tag == "h2": self.flush(0.9)
        elif tag in ("h4", "h3", "h5"): self.flush(0.7)
        elif tag == "dt": self.buf.append(":"); self.flush(0.2)   # a key term, then its definition (the study guide's)
        elif tag in ("p", "li", "blockquote", "dd"): self.flush()
        elif tag == "b" and self.in_tested and not self.items: self.flush(0.3)
        elif tag == "div" and self.in_tested: self.flush(0.8); self.in_tested = False

    _row_is_head = False

    def handle_data(self, d):
        if self.table is not None:
            if self.cell is not None: self.cell.append(d)
            if self.stack and self.stack[-1] == "th": self._row_is_head = True
            return
        if self.stack and self.stack[-1] == "say": self.sbuf.append(d); return   # shown, not spoken (data-say is)
        # a power of ten in a count, 10<sup>9</sup>/L: "10 to the ninth per liter", not "109"
        if self.stack and self.stack[-1] == "sup" and d.strip().isdigit() and re.search(r"\b10\s*$", "".join(self.buf)):
            self.buf.append(" to the " + POWER.get(d.strip(), d.strip()) + " "); self.sbuf.append(d); return
        # High yield's topic number (<span class="hy-n">2</span>): "Topic 2." aloud, the number alone on the page
        self.buf.append("Topic " + d.strip() + ". " if self.stack and self.stack[-1] == "hy-n" and d.strip() else d)
        self.sbuf.append(d)


def spoken(html_text, shown=False):
    """The notes as ('text', s) and ('pause', seconds) items; with shown=True each text item is ('text', s, words on the page)."""
    p = Spoken(); p.feed(html_text); p.flush()
    out, k = [], 0
    for kind, v in p.items:
        if kind == "text":
            v = say(v)
            v = re.sub(r"\(\s*\)", "", " ".join(v.split()))
            if shown: out.append((kind, v, p.shown[k])); k += 1; continue
        out.append((kind, v))
    return out


def text_hash(html_text):
    """Which text a recording was made from: the first 12 hex digits of the SHA-1 of the notes' HTML (UTF-8), as
    tools/hub-next/build.mjs and tools/ci/smoke.js compute it for High yield."""
    return hashlib.sha1(html_text.encode("utf-8")).hexdigest()[:12]


def load(path):
    """({level: {lecture: html}}, the audio folder) from a hub on the engine (hubs/<hub>/content/notes.json: full, plain
    and hy; named by its hub id, its folder, its page or the file itself) or an old single-file hub's index.html (full, plain)."""
    root = os.path.dirname(HERE)
    if not os.path.isfile(path) and os.path.isfile(os.path.join(root, "hubs", path, "content", "notes.json")):
        path = os.path.join(root, "hubs", path, "content", "notes.json")            # a hub id
    elif os.path.isdir(path) and os.path.isfile(os.path.join(path, "content", "notes.json")):
        path = os.path.join(path, "content", "notes.json")                          # the hub's folder
    elif path.endswith(".html") and os.path.isfile(os.path.join(os.path.dirname(os.path.abspath(path)), "content", "notes.json")):
        path = os.path.join(os.path.dirname(os.path.abspath(path)), "content", "notes.json")   # the engine hub's page
    if path.endswith(".json"):
        notes = json.load(open(path, encoding="utf-8"))
        hub_dir = os.path.dirname(os.path.dirname(os.path.abspath(path)))
        # every text the hub could have a recording of (tools/audio/texts.mjs, which the build, the push and the smoke lint
        # read too): a lecture's levels, or each section's on a hub that records by section (core.json's "recBy", the boards
        # hub), and a professor's study guide (study.json's guide, the page #notes/guide), one recording, audio/guide.mp3
        T = json.loads(subprocess.run(["node", os.path.join(HERE, "audio", "texts.mjs"), os.path.dirname(os.path.abspath(path))], check=True, capture_output=True, text=True).stdout)
        R = {lv: {} for lv in ("full", "plain", "hy") if isinstance(notes.get(lv), dict)}
        for key, h in T.items():
            if key == "guide": R["guide"] = {"guide": h}
            else: lec, lv = key.rsplit("-", 1); R[lv][lec] = h
        return R, os.path.join(hub_dir, "audio")
    return readings(open(path, encoding="utf-8").read()), os.path.join(os.path.dirname(os.path.abspath(path)), "audio")


def readings(hub_html):
    def grab(name):
        m = re.search(r"^var " + name + r" = (\{.*\});$", hub_html, re.M)
        if m and json.loads(m.group(1)): return json.loads(m.group(1))
        # perio's layout: `var NAME = {};`, then one template literal per lecture, NAME['<id>'] = `...`; closed by a `; line
        out = {}
        for lec, body in re.findall(r"^" + name + r"\['([^']+)'\] = `\n?(.*?)\n?`;$", hub_html, re.M | re.S):
            if "${" in body or "\\" in body: sys.exit(name + "['" + lec + "'] uses ${...} or a backslash escape: not supported")
            out[lec] = body
        if not out: sys.exit("no `var " + name + " = {...};` line and no " + name + "['<id>'] = `...`; blocks in the hub")
        return out
    return {"full": grab("READINGS"), "plain": grab("READINGS_PLAIN")}


def render(items, out_mp3, voice, speed, h=None):
    """items: spoken(html, shown=True). Writes out_mp3 and, beside it, its words file (tools/narration_words.py) from
    Kokoro's own timings: when each word of the notes is spoken, for the redesign's Follow along highlight; h: text_hash()
    of the notes it was made from."""
    from kokoro_ready import ensure
    kdir = ensure()   # installs Kokoro the first time it's missing (tools/kokoro-setup.sh)
    import soundfile as sf
    import narration_words as nw
    from kokoro_onnx import Kokoro
    k = Kokoro(os.path.join(kdir, "kokoro-v1.0.onnx"), os.path.join(kdir, "voices-v1.0.bin"))
    audio, timed = nw.render_items(nw.Phonemes(k), items, voice, speed)
    wav = tempfile.mktemp(suffix=".wav")
    sf.write(wav, audio, SR)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-ac", "1", "-ar", str(SR), "-b:a", "64k", out_mp3], check=True)
    os.remove(wav)
    nw.write_file(out_mp3, timed, len(audio) / SR, h)


def out_path(audio_dir, lec, level):
    """audio/<lecture>-<level>.mp3; the study guide's is audio/guide.mp3"""
    return os.path.join(audio_dir, "guide.mp3" if level == "guide" else "%s-%s.mp3" % (lec, level))


def split_ph(ph, n=400):
    if len(ph) <= n: return [ph]
    out, cur = [], ""
    for part in re.split(r"(?<=[.!?;:,])\s+", ph):
        if len(cur) + len(part) + 1 > n and cur: out.append(cur); cur = part
        else: cur = (cur + " " + part).strip()
    if cur: out.append(cur)
    final = []
    for c in out:
        while len(c) > n:
            i = c.rfind(" ", 0, n); i = i if i > 0 else n
            final.append(c[:i]); c = c[i:].strip()
        final.append(c)
    return final


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("hub")
    ap.add_argument("--lec", action="append")
    ap.add_argument("--level", choices=["full", "plain", "hy", "guide"], action="append")
    ap.add_argument("--voice", default="af_heart")
    ap.add_argument("--speed", type=float, default=1.0)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--text", action="store_true")
    ap.add_argument("--jobs", type=int, default=1)
    a = ap.parse_args()
    R, audio_dir = load(a.hub)
    os.makedirs(audio_dir, exist_ok=True)
    jobs = []
    for level in (a.level or list(R)):
        if level not in R: sys.exit("no %s level in %s" % (level, a.hub))
        for lec in R[level]:
            # --lec pharm names every section of pharm on a hub that records by section
            if a.lec and lec not in a.lec and not any(lec.startswith(x + "-") and x not in R[level] for x in a.lec): continue
            out = out_path(audio_dir, lec, level)
            if a.text:
                print("=== %s %s" % (lec, level)); print("\n".join(v for k, v in spoken(R[level][lec]) if k == "text")); continue
            if os.path.exists(out) and not a.force: print("skip", out); continue
            jobs.append((lec, level, out))
    if a.text or not jobs: return
    from kokoro_ready import ensure
    ensure()   # once, before any parallel workers start, so they don't all install it at the same time
    if a.jobs > 1 and len(jobs) > 1:
        # longest lecture first, each to the worker with the least text so far, so they all finish about together
        loads = [[0, []] for _ in range(a.jobs)]
        for job in sorted(jobs, key=lambda j: -len(R[j[1]][j[0]])):
            w = min(loads, key=lambda x: x[0]); w[0] += len(R[job[1]][job[0]]); w[1].append(job)
        procs = []
        for _, mine in loads:
            if not mine: continue
            args = [sys.executable, os.path.abspath(__file__), a.hub, "--voice", a.voice, "--speed", str(a.speed), "--force"]
            for lec, level, _ in mine: args += ["--only", lec + ":" + level]
            procs.append(subprocess.Popen(args, env=dict(os.environ, OMP_NUM_THREADS="1")))
        sys.exit(max(p.wait() for p in procs))
    for lec, level, out in jobs:
        render(spoken(R[level][lec], shown=True), out, a.voice, a.speed, text_hash(R[level][lec])); print("wrote", out, flush=True)


if __name__ == "__main__":
    if "--only" in sys.argv:
        # internal: a worker process for --jobs
        i = sys.argv.index("--only"); pairs = []
        argv = sys.argv[1:]
        while "--only" in argv:
            j = argv.index("--only"); pairs.append(argv[j + 1]); del argv[j:j + 2]
        hub = argv[0]; voice = argv[argv.index("--voice") + 1]; speed = float(argv[argv.index("--speed") + 1])
        R, audio_dir = load(hub)
        for p in pairs:
            lec, level = p.split(":")
            out = out_path(audio_dir, lec, level)
            render(spoken(R[level][lec], shown=True), out, voice, speed, text_hash(R[level][lec])); print("wrote", out, flush=True)
    else:
        main()
