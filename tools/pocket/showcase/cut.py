"""An edit in musical sections. A shot's weight is its share of the section."""

import json, pathlib

here = pathlib.Path(__file__).resolve().parent
library = json.loads((here.parents[2] / "src/boards/pocket/sound/list.json").read_text())
shots = []
songs = []


def section(title, song, bars, *cuts, part="a", air=None):
    start = songs[-1][1] if songs else 0
    duration = library["songs"][song]["seconds"] * bars / 8
    songs.append((start, start + duration, song, part, air))
    total = sum(x[1] for x in cuts)
    units = 0
    for i, (clip, weight, text, *other) in enumerate(cuts):
        a = round(12 * (start + units / total * duration))
        units += weight
        b = round(12 * (start + units / total * duration))
        shots.append((a, b, clip, text, other[0] if other else "", title if i == 0 else ""))


def ui(name):
    return "@" + name


section("Crown Harbor", "theme", 2, ("title", 1, "", "Crowned molar and automatic arena tour"), air="rain")
section(
    "Graduation",
    "opening",
    6,
    ("opening0", 3.2, "You play a newly minted dentist."),
    ("opening1", 4.3, "“Doctor Timothy Tooth!”"),
    ("opening2", 3.4, "“I’m fine! I meant to do that.”"),
    ("opening4", 5, "Everyone else had a job to get to. Timmy had mail."),
)
section(
    "The invitation",
    "opening_mail",
    3,
    (
        "opening5",
        7,
        "Dear Doctor, our dentist locked his door one winter.\nWe all have toothache now. Please come.",
    ),
    ("opening6", 3, "Love, Crown Harbor (all of it)."),
)
section(
    "The crossing",
    "opening_ferry",
    4,
    ("opening7", 3.4, ""),
    ("opening8", 5.2, "“You’re the dentist? Good. Not for me. I’m fine.”"),
    air="wind",
)
section(
    "The practice",
    "opening_door",
    6,
    ("opening10", 4.6, "It just needs a little love."),
    ("opening11", 4, "And a door handle."),
    ("opening13", 2.4, "“Mrow.”"),
    ("opening14", 3, "“Mason. You look like a Mason.”"),
    ("opening15", 3.5, "The old dentist left his headlamp behind."),
    air="rain",
)
section(
    "Day shift",
    "morning",
    8,
    ("day0", 5, "By day, you run the practice."),
    (ui("day-1-practice"), 4, "Call in a patient from the waiting room."),
    (ui("day-2-meet"), 5, "Read her chart and work through the case."),
    (ui("day-7-bye"), 5, "Lorraine leaves a letter for the wall."),
    air="birds",
)
section(
    "The way down",
    "gumwood",
    8,
    ("opening16", 4, "At night, the lamp shrinks Timmy small enough\nto walk inside a patient’s mouth."),
    (ui("pack-map"), 5, "Choose a path through the gums."),
    ("gingi", 8, "", "Gumwood"),
    (ui("pack-camp"), 3.5, "Rest by the fire or polish an instrument."),
    air="gumwood",
)
section(
    "A turn against Old Calculus",
    "gumwood",
    8,
    (ui("boss-1-question"), 7, "Each turn starts with a dental boards question."),
    (ui("boss-1-cards"), 5, "Play instruments from your hand to attack or block."),
    ("calculus", 6, ""),
    (ui("pack-pay"), 4, "Bring the night’s earnings back to the practice."),
    part="b",
    air="gumwood",
)
section(
    "The first clue",
    "story",
    7,
    ("redcomplex", 5, "On the third night, the germs have packed their bags."),
    ("gumwood1", 2.8, "“Where will you go?”"),
    ("gumwood2", 3.4, "“Away from the sweet.”"),
    ("gumwood3", 3.6, ""),
    ("gumwood4", 4.8, "“I can hear the sea in there! No, wait. That’s the sea.”"),
    ("gumwood8", 5, "Rosa finds an envelope in the old mail.\nIt smells of bread."),
)
section(
    "Four seasons",
    "morning2",
    7,
    ("day1", 5, "The first few patients pay for new rooms."),
    ("day2", 5, "Neighbors come to work with you."),
    ("day3", 5, ""),
    ("day4", 5, "Rosa keeps the envelope safe at the front desk."),
    air="practice",
)
section(
    "Enamel Heights",
    "enamel",
    8,
    ("cavity", 8, "", "Enamel Heights"),
    ("enamel0", 4, "Who’s been running the mine?"),
    ("enamel2", 4, "“We never saw anyone. We heard humming.”"),
    ("enamel3", 2, ""),
    air="enamel",
)
section(
    "The Canals",
    "canals",
    8,
    ("lodger", 7, "", "The Canals"),
    ("canals0", 3.5, "Down by the water, someone left a mark."),
    ("canals8", 3.5, "“A.L. That’s on my headlamp.”"),
    ("canals9", 3.5, "“Somebody’s been down here before me.”"),
    air="canals",
)
section(
    "The Bridgeworks",
    "bridgeworks",
    8,
    ("bruxa", 7, "", "The Bridgeworks"),
    ("bridgeworks0", 4, "The crew remembers two visitors."),
    ("bridgeworks2", 3.8, "“One of them was tiny.”"),
    air="bridgeworks",
)
section(
    "Papilla Meadows",
    "papilla",
    8,
    ("shaggy", 7, "", "Papilla Meadows"),
    ("papilla0", 4.5, "All Old Shaggy wanted was a bath."),
    ("papilla2", 3.5, "“I can see my feet. Hello, feet.”"),
    ("papilla9", 5, "Across the street, a light comes on in the attic."),
    air="papilla",
)
section(
    "Echo Caverns",
    "echo",
    8,
    ("wisdom", 8, "", "Echo Caverns"),
    ("echo0", 4, "Even Old Wisdom needs a bedtime story."),
    ("echo3", 3, "“Good night.”"),
    ("echo7", 5.6, "A note in the old dentist’s hand.\n“I can’t come tomorrow. I’m sorry. It wasn’t you.”"),
    air="echo",
)
section(
    "The Red Line",
    "redline",
    8,
    ("storm", 7, "", "The Red Line"),
    ("redline0", 4, "The runaway train finally stops."),
    ("redline7", 6, "There’s music up the hill. Somebody’s swept the platform."),
    air="redline",
)
section(
    "The Night Fair",
    "fair",
    8,
    ("ringmaster", 8, "", "The Night Fair"),
    ("fair4", 6, "A child whistles five notes. The Ringmaster freezes."),
    ("fair5", 5, "Then he takes off his mask."),
    air="fair",
)
section(
    "Sweet",
    "fair2",
    8,
    ("fair6", 4, "“You’re not him.”"),
    ("fair7", 5, "Sweet built the whole fair so his old friend could find him."),
    ("fair8", 6, "One word on each candy wrapper.\n“Come and see me. I kept your seat.”"),
)
section(
    "Across the street",
    "story",
    8,
    ("home11", 2.4, "“Two bowls, Rosa.”"),
    ("home12", 5, "“One’s mine. The other goes across the street.\nIt has for eleven years.”"),
    ("home15", 4.6, "Tonight they take the letter, too."),
    ("home17", 3.6, ""),
    ("home110", 3.4, "Dr. Abe Linwood. The dentist who locked the door."),
    ("home115", 5, "He knows the smell of Maggie’s bakery."),
    part="b",
)
section(
    "Maggie’s letter",
    "story_sad",
    8,
    ("home20", 4, "Maggie had a sore tooth. Abe told her it could wait."),
    ("home21", 5, "It couldn’t. She spent weeks in the hospital.\nHe never picked up his mirror again."),
    ("home22", 3.3, "“I’m fine, Abe. I was never angry.”"),
    ("home23", 4, "“It was one tooth. You looked after all the others.”"),
    ("home24", 4.3, "“Come and see me. I kept your seat, by the oven.”"),
    ("home25", 3.3, "“You’ll be thin by now. Eat something.”"),
    ("home26", 5, ""),
)
section(
    "The last patient",
    "linwood",
    8,
    ("home27", 5.6, "It’s a narrow street. It takes him a while."),
    ("home29", 3.4, "Sweet is waiting inside a matchbox."),
    ("home210", 3, "“I’d like to make an appointment.”"),
    ("home211", 5, "“You’re down for tonight. I’ve put you down for every night.”"),
    (
        "finale",
        10,
        "Inside Abe’s mouth, eight familiar places lie under dust.\nThis time every right answer clears a little away.",
    ),
)
section(
    "Five notes",
    "homeward_quiet",
    8,
    ("home30", 4.8, "Two seats. One very small."),
    ("home31", 3.5, "“It’s all right. This is when he hums.”"),
    ("home33", 3, "“It used to be.”"),
    ("home36", 3.2, "“It’ll be dark by now.”"),
    ("home37", 5.6, ""),
    ("home38", 3.6, "For forty years, those five notes guided Sweet home."),
    ("home39", 2.7, "“You haven’t grown a bit.”"),
    ("home310", 2.2, "“I had stilts.”"),
    ("home311", 3, "“You said you couldn’t come tomorrow.”"),
)
section(
    "The day after",
    "homeward_again",
    8,
    ("home313", 3.6, "“What about the day after?”"),
    ("home314", 3.6, "“I should have come the day after.”"),
    ("home315", 4.4, "“I kept your seat.”"),
    ("home40", 3.6, "At the practice, the clock still says ten past four."),
    ("home43", 4.6, "“I stopped it. The day I locked the door.”"),
    ("home47", 7.4, ""),
)
section(
    "By the oven",
    "homeward",
    8,
    ("home48", 4.9, ""),
    ("home49", 2.2, "“I’m late, Maggie.”"),
    ("home410", 2.5, "“You’re thin. Sit down.”"),
    ("home411", 2.2, "“And who’s this?”"),
    ("home412", 4, "“This is Sweet. I should have said so years ago.”"),
    ("home413", 6.4, "Maggie finds a seat for Sweet, too."),
    ("home50", 3.8, ""),
)
section(
    "Back tomorrow",
    "homeward",
    8,
    ("home53", 3.6, "“Off you go, Doctor. We’ll leave a light on.”"),
    ("home54", 5.8, ""),
    ("home56", 4.2, ""),
    ("home59", 5, ""),
    ("home510", 10, ""),
    part="b",
)
if __name__ == "__main__":
    for a, b, clip, text, label, title in shots:
        if title:
            print(f"{a//720}:{a//12%60:02}  {title}")
    print(shots[-1][1] / 12)
