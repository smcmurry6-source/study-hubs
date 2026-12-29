"""Short nonverbal replies for the film, made with the game's creature voice model."""

import pathlib
import re
import sys
import numpy as np
from scipy.signal import resample_poly

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1] / "music"))
from fx import voice, SR

# Voice pitch, size, roughness, breath. Sweet's settings come from fx.sweet.
cast = {
    "The dean": (177, 1.06, .18, .09),
    "Timmy": (353, .69, .05, .11),
    "Captain Juno": (231, .98, .25, .12),
    "Marlo": (252, .88, .14, .10),
    "Rosa": (294, .79, .08, .12),
    "Fern": (405, .63, .03, .13),
    "Nell": (320, .81, .06, .10),
    "Dr. Linwood": (164, 1.14, .17, .17),
    "Maggie": (265, .88, .07, .17),
    "Sweet": (520, .50, .02, .30),
}

# The cat, the dark and Sweet's first line already have their own timed effects.
calls = {
    "All three": ("gingi", "trep", "fuso"),
    "All five": ("mutans", "lacto", "gremlin"),
    "All four": ("screw", "elastic", "dentures"),
    "Old Shaggy": ("shaggy",),
}


def reply(who, text, seed, rate):
    pitch, size, rough, breath = cast[who]
    rng = np.random.default_rng(seed)
    # Two short phrases at most. Follow the punctuation, then let the player read.
    vowels = re.findall(r"[aeiouy]+|[,.!?…]+", text.lower().replace("y", "i"))
    sounds = []
    n = 0
    for i, token in enumerate(vowels):
        if token[0] not in "aeiou":
            sounds.append((0, 0, 0, 0, .14))
            if n >= 4:
                break
            continue
        n += 1
        close = vowels[i + 1:i + 2] or ["."]
        end = close[0][0] in ",.!?…" or n == 7
        p = pitch * rng.uniform(.91, 1.14)
        fall = 1.24 if "?" in close else .76 if end else rng.uniform(.87, 1.18)
        start = "m" if n == 1 and who in ("Maggie", "Dr. Linwood") else token[0]
        finish = "m" if end and fall < 1 else token[-1]
        sounds.append((start, finish, p, p * fall, rng.uniform(.14, .20) if end else rng.uniform(.08, .13)))
        sounds.append((0, 0, 0, 0, rng.uniform(.012, .035)))
        if n == 7:
            break
    x = voice(rng, sounds, size, rough, breath)
    return resample_poly(x, rate, SR).astype(np.float32)[:, None]
