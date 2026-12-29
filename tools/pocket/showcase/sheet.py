import pathlib
from cut import shots
from PIL import Image, ImageDraw, ImageFont
import sys

root = pathlib.Path(sys.argv[1])
dest = pathlib.Path(sys.argv[2])


def font(size, bold=False):
    return ImageFont.truetype(
        "/usr/share/fonts/truetype/open-sans/OpenSans-" + ("Bold" if bold else "Regular") + ".ttf", size
    )


def tc(a):
    return f"{a//720}:{a//12%60:02}"


def sheet(stills, filename):
    img = Image.new("RGB", (1480, 150 + ((len(stills) + 3) // 4) * 252), "#1b172c")
    d = ImageDraw.Draw(img)
    d.text(
        (40, 22), "Crown Harbor", font=ImageFont.truetype(str(root / "fonts/jersey-10.ttf"), 82), fill="#ffe5a3"
    )
    d.text(
        (1440, 66),
        "BOARDS HUB    /    STORYBOARD     •     CONTAINS SPOILERS",
        font=font(22, True),
        anchor="rm",
        fill="#f9c9b2",
    )
    for j, (a, label, file) in enumerate(stills):
        x, y = j % 4 * 355 + 40, j // 4 * 252 + 125
        img.paste(Image.open(file).resize((336, 189), Image.Resampling.LANCZOS), (x, y))
        d.text((x, y + 196), tc(a), font=font(17, True), fill="#ffcf8d")
        d.text((x + 55, y + 196), label, font=font(17), fill="#fff9ef")
    img.save(filename, quality=92)


if __name__ == "__main__":
    names = [
        "The new start screen",
        "The dean calls Timmy",
        "A letter from the town",
        "Juno’s ferry",
        "The missing handle",
        "Lorraine’s chart",
        "Gingi",
        "A hand of instruments",
        "The raft",
        "The first two rooms",
        "The Cavity",
        "A.L.",
        "The night crew",
        "Old Shaggy",
        "The farewell note",
        "The Storm",
        "The Ringmaster",
        "Behind the mask",
        "Dr. Linwood",
        "The attic",
        "Abe’s last night",
        "A familiar tune",
        "The clock",
        "Maggie’s bakery",
        "The lamps come on",
    ]
    choices = "title opening1 opening5 opening7 opening11 @day-2-meet gingi @boss-1-cards gumwood3 day0 cavity canals8 bridgeworks0 shaggy echo7 storm ringmaster fair6 home110 home21 finale home37 home47 home49 home59".split()
    stills = []
    lines = [
        "# Crown Harbor · shot list",
        "",
        "The eight-minute film includes the ending. For private sharing, off the site.",
        "",
    ]
    for a, b, id, text, label, title in shots:
        if title:
            lines += ["", f"## {tc(a)}  {title}", ""]
        lines.append(f"- {tc(a)}  `{id}`  " + (text or label or "Hold for the music.").replace("\n", " "))
        if id in choices:
            if id == "title":
                file = root / "title" / "title_58.jpg"
            elif id.startswith("@"):
                file = root / "ui" / (id[1:] + "-laptop.png")
            else:
                file = root / "board" / (id + ".jpg")
                if not file.exists():
                    file = root / "rush" / (id + "_24.jpg")
            stills.append((a, names[choices.index(id)], file))
    sheet(stills, dest / "Crown-Harbor-storyboard.jpg")
    (dest / "Crown-Harbor-shots.md").write_text("\n".join(lines) + "\n")
