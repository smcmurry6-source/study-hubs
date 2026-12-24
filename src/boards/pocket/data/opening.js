/* The opening's words, in order (docs/boards/game/OPENING.md): five scenes, a beat to a line. 110 words said at the most (tools/ci/game-story.js counts them).
     s      which picture (world/film.js SETS)
     who    who says it, say what: with nobody, it's told. No words: a moment to look at
     ms     how long it stays without a tap. walk, and so on, are timed to it in film.js
     fx     [[seconds in, sound, how much]]
     still  the second to show whoever wants less motion. Without it, how the beat ends
     quiet  the tune waits: only what's under it plays
     alt    the picture, for whoever can't see it. On a scene's first beat */
'use strict';
module.exports = [
  { s: 'hall', ms: 2600, alt: 'A warm hall with red curtains, and rows of square caps. It’s graduation.' },
  { s: 'hall', who: 'The dean', say: 'Doctor Timothy Tooth!', ms: 4300, fx: [[.4, 'cheer'], [3.5, 'poof']] },
  { s: 'hall', who: 'Timmy', say: 'I’m fine! I meant to do that.', ms: 3400, fx: [[.25, 'land']] },
  { s: 'hall', ms: 4200, fx: [[1.1, 'cheer'], [1.2, 'pay']] },
  { s: 'empty', say: 'Everyone else had a job to get to. Timmy had mail.', ms: 4800, quiet: true, fx: [[2.6, 'page']], alt: 'The hall empties. Timmy is alone on the stage with an envelope.' },
  { s: 'letter', say: 'Dear Doctor. Our dentist locked his door one winter. We all have toothache now. Please come.', ms: 7200, quiet: true, fx: [[.7, 'page']], alt: 'A letter with a key taped inside it, signed all over by a whole town.' },
  { s: 'letter', say: 'Love, Crown Harbor (all of it).', ms: 3300, quiet: true },
  { s: 'ferry', ms: 3400, alt: 'A small ferry at night. Timmy stands at the rail with one suitcase and his diploma. A lighthouse turns ahead.' },
  { s: 'ferry', who: 'Captain Juno', say: 'You’re the dentist? Good. Not for me. I’m fine.', ms: 5200 },
  { s: 'ferry', ms: 3800 },
  { s: 'door', say: 'It just needs a little love.', ms: 5000, fx: [[1, 'step'], [1.6, 'step'], [2.2, 'step']], alt: 'The practice, from the street. Planks over the windows, holes in the roof, and its sign on one chain.' },
  { s: 'door', say: 'And a door handle.', ms: 4200, still: 2.4, fx: [[.4, 'lock'], [.9, 'lock'], [1.5, 'clang'], [2.9, 'door']] },
  { s: 'inside', who: 'Timmy', say: 'Hello?', ms: 3200, fx: [[1.9, 'page']], alt: 'Inside: cobwebs, old mail behind the door, a clock stopped at ten past four, one broken chair, and a hole with the sky in it.' },
  { s: 'inside', who: 'A cat', say: 'Mrow.', ms: 2600, fx: [[.2, 'cat']] },
  { s: 'desk', ms: 3600, still: 2.05, fx: [[2, 'light']], alt: 'An old headlamp on its hook over the desk. It flickers, by itself.' },
  { s: 'desk', who: 'Timmy', say: 'Four ninety-eight… four ninety-nine… five hundred dollars.', ms: 5000, fx: [[.4, 'coin', 2], [.9, 'coin', 4], [1.4, 'coin', 1], [2.6, 'coin', 5], [3.6, 'coin', 7]] },
  { s: 'desk', who: 'Timmy', say: 'Good view, though.', ms: 3400 },
  { s: 'desk', who: 'Timmy', say: 'Well. It’s mine.', ms: 4200 },
];
