/* The first day of a new practice, in words (ui/opening.js, docs/boards/game/OPENING.md): what each step says, the repairs and what they cost. They come to exactly the $500 in the jar.
     FIX   in the order of their bits in the save. at: where in the practice it happens, for the dust */
'use strict';
const FIX = [
  { name: 'The roof', text: 'Where the sky comes in.', done: 'The sky is back outside.', cost: 150, at: [60, 20, 60] },
  { name: 'Planks and glass', text: 'So the windows are windows again.', done: 'There’s a harbor out there.', cost: 80, at: [10, 26, 150] },
  { name: 'Cobwebs and plaster', text: 'The spiders have been told.', done: 'Mostly plaster now.', cost: 20, at: [50, 14, 170] },
  { name: 'Power and water', text: 'For the lights, the tools and the kettle.', done: 'Everything hums a little.', cost: 100, at: [80, 20, 100] },
  { name: 'A secondhand chair', text: 'The lever says UP. The chair has read it.', done: 'It squeaks, but it’s yours.', cost: 150, at: [46, 8, 50] },
];
const STEPS = {
  fix: ['Five hundred dollars', 'It will go fast. Start wherever you like.'],
  fixed: ['That was all of it', 'It’s a practice again. The jar stays, for whatever comes next.'],
  hang: ['One more thing', 'Timmy carried his diploma all the way here. Hang it anywhere you like. Everything you own can be moved, any time.'],
  sign: ['Ready?', 'Nobody comes in while the sign says Closed. Turn it, and you’re a dentist.'],
  marlo: ['Your first patient', 'Marlo keeps the lighthouse, and he’s holding his jaw. Patients come with questions. Your answers are how you treat them.'],
  asks: 'Pick one. How sure are you?',
  paid: ['The first dollars', 'Marlo put them in the jar, and lay back down. It still hurts. The money’s yours to spend.'],
  lamp: ['The old headlamp', 'It lit up by itself. Marlo’s in the chair with a gum pocket 7 mm deep, and something grumpy has moved in. Take the lamp, and Timmy can go see.'],
  day: ['So that’s the job', 'Every day has the same three things in it. Do them in any order. Whatever you leave keeps till tomorrow.'],
};
const SAY = {
  rosa: 'There you are. I never left, you know. It’s my own broom.',
  day: ({ money, next, can }) => [['Use the lamp.', 'It takes you down at night. That pays the most, and Marlo’s pocket heals a little every time.'], ['See a patient.', 'Two come in every day. Each right answer pays.'], ['Build.', can ? `You have $${money}. That’s enough for your first new room.` : `You have $${money}. The first new room is $${next}, and the catalog has smaller things.`]],
};
/* what Marlo asks: a sore lower tooth, in one of the hub's own easy questions, whichever of these they haven't seen. After that, any short easy one */
const ASKS = ['b-endo-0141', 'b-endo-0138', 'b-endo-0159'];
module.exports = { FIX, STEPS, SAY, ASKS };
