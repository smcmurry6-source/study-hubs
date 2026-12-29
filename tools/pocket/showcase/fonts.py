"""Convert the game's own display font for libass."""

from pathlib import Path
from fontTools.ttLib import TTFont
import sys

fonts = Path(sys.argv[1]) / "fonts"
fonts.mkdir(exist_ok=True)
font = TTFont(Path(__file__).resolve().parents[3] / "hubs/boards/game/jersey-10.woff2")
font.flavor = None
font.save(fonts / "jersey-10.ttf")
