/* The almanac's own words (docs/boards/game/WORLD.md): one true thing about each germ you can meet, and what the wrappers say. In more.js.
   A germ's `ref` is the checked record its fact comes from (src/boards/facts), as for the hub's questions: a new region adds its five here (tools/ci/game-goals.test.js looks every one up). Until then a germ's page has only the game's words */
'use strict';
const TRUE = {
  gingi: { ref: 'OBF-9', text: 'Hundreds of kinds of bacteria can live in one mouth’s biofilm. Some use up the oxygen, and that suits the ones who can’t stand it.' },
  trep: { ref: 'OBF-4', text: 'The gap between gum and tooth is the gingival crevice. Its fluid carries antibodies and the cells that eat bacteria.' },
  fuso: { ref: 'OBF-7', text: 'Biofilm bacteria sit in a slime they make themselves, rich in sugars, with proteins, fats and nucleic acids in it.' },
  calculus: { ref: 'BF-5', text: 'Calculus is plaque that has mineralized. It’s rough, which gives the next bacteria a good place to hold on.' },
  redcomplex: { ref: 'PSY-1', text: 'About 42% of US adults aged 30 or older who still have teeth have periodontitis. The bone is lost to the body’s own answer to the plaque.' },
};
/* which region's wrapper has which word, in the order they read (docs/boards/game/OUTLINE.md). Where each one is hidden is ui/notice.js WRAPS */
const WORDS = [['echo', 'come'], ['papilla', 'and'], ['canals', 'see'], ['redline', 'me'], ['fair', 'I'], ['gumwood', 'kept'], ['enamel', 'your'], ['bridgeworks', 'seat']];
module.exports = { TRUE, WORDS };
