# The Crown Harbor trailer

A two-minute gameplay trailer of [Crown Harbor](../../../vault/hubs/boards.md), the INBDE Hub's game, narrated by Timmy
([the task](../../../vault/tasks/2027-01-01-inbde-trailers.md)). It makes a file to send the class. The film, its footage and its sound
are never committed (`out/` is ignored) and never go on the site.

- [`outline.md`](outline.md): what's in it, shot by shot, as Sam approved it, how much of the story it gives away, and what's staged.
- [`script.md`](script.md): what Timmy says.

## Making it

It needs Playwright with Chromium, ffmpeg, Python with numpy, scipy and Pillow, the voice
([narrate-with-kokoro](../../../vault/how-to/narrate-with-kokoro.md)) and the game's music (`node tools/pocket/sounds.mjs` fetches it
into `tools/pocket/music/out/`).

```bash
python3 tools/pocket/trailer/voice.py                 # the narration, a file to a line (c07,c15: only those)
node tools/pocket/trailer/takes.js fight --every 10   # look a shot over quickly: one frame in ten
node tools/pocket/trailer/takes.js fight,boss         # the real thing; a take that's whole already is left alone without --again
python3 tools/pocket/trailer/finish.py --all          # the edit, the words, the picture, the sound, and the film
python3 tools/pocket/trailer/compose.py --at 42,63.5  # single frames of it, full size (out/look/)
```

| File | What it does |
|---|---|
| `stage.js` | The recorder. The real hub page on a stopped clock, moved on exactly 1/30 s a frame, so it's smooth however slowly it's drawn here |
| `takes.js` | Every shot, played for real on a made-up save, with its questions answered by their real key |
| `edit.py` | The whole edit in one list: cuts, captions, the game's lines, narration and music. Every cut is on a beat; change one number and what follows moves |
| `words.js` | Draws the captions and the game's lines |
| `compose.py` | Puts the picture together, and makes contact sheets of it (`out/sheet/`) |
| `mix.py` | The sound: the narration, the game's score cut to the edit, and the game's effects where each take heard them. Prints the loudness |
| `finish.py` | The film, and its `.vtt` and `.srt` |

All of the takes are about 6,000 frames, and about a quarter of an hour with three at a time on four cores.

## Good to know

- **Nothing leaves the machine.** The pages are opened behind `tools/ci/no-leaks.js`, and every request that isn't a file of this checkout
  is answered with nothing. Saves and numbers are made up, and there are no names.
- `stage.js` changes a few lines of the built game as it's served (its frame loop, its fight to keep up on slow machines, and the size of
  its pixels, which is always a whole number here). If the game has moved on and one isn't found, it stops and says which.
- A take's `take.json` has its marks (when something was pressed) and everything the game's sound was asked to play, by frame. That's
  what the edit is timed from, and how the effects land where they should.
- A question has to be up for as long as it takes to read before "I'm sure" charges anything: the game checks.
- The story: [the outline of it](../../../docs/boards/game/OUTLINE.md) says what comes when. The trailer stops at the film that ends
  Gumwood, the first place, and only glimpses three later ones, with nobody in them.
