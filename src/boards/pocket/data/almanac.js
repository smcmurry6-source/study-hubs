/* The almanac's own words (docs/boards/game/WORLD.md): one true thing about each germ you can meet, and what the wrappers say. In more.js.
   A germ's `ref` is the checked record its fact comes from (src/boards/facts), as for the hub's questions: a new region adds its five here (tools/ci/game-goals.test.js looks every one up). Until then a germ's page has only the game's words */
'use strict';
const TRUE = {
  gingi: { ref: 'OBF-9', text: 'Hundreds of kinds of bacteria can live in one mouth’s biofilm. Some use up the oxygen, and that suits the ones who can’t stand it.' },
  trep: { ref: 'OBF-4', text: 'The gap between gum and tooth is the gingival crevice. Its fluid carries antibodies and the cells that eat bacteria.' },
  fuso: { ref: 'OBF-7', text: 'Biofilm bacteria sit in a slime they make themselves, rich in sugars, with proteins, fats and nucleic acids in it.' },
  calculus: { ref: 'BF-5', text: 'Calculus is plaque that has mineralized. It’s rough, which gives the next bacteria a good place to hold on.' },
  redcomplex: { ref: 'PSY-1', text: 'About 42% of US adults aged 30 or older who still have teeth have periodontitis. The bone is lost to the body’s own answer to the plaque.' },
  mutans: { ref: 'CAR-5', text: 'Within minutes of something sweet, plaque turns acid enough to dissolve enamel. Saliva slowly brings it back.' },
  lacto: { ref: 'CAR-3', text: 'Lactobacilli go with decay that has already reached the dentin, more than with the start of it.' },
  gremlin: { ref: 'CAR-7', text: 'How often you have sugar matters, as well as how much. Between meals, each time makes the acid last longer.' },
  whitespot: { ref: 'EST-9', text: 'A white spot looks chalky because enamel that has lost mineral bends light differently. Its pores hold air or saliva.' },
  cavity: { ref: 'CAR-1', text: 'Decay comes and goes: teeth lose mineral and take it back, all the time. A cavity is what’s left when they lose more.' },
  wisp: { ref: 'EN-4', text: 'An inflamed nerve can ache by itself, linger after something cold, and be felt in another place entirely.' },
  faecalis: { ref: 'EN-95', text: 'When a root canal treatment fails, it’s most often bacteria that stayed on in the canal, or got back in past a leak.' },
  raft: { ref: 'EN-94', text: 'Once the pulp has died, bacteria settle in the canals. A root canal treatment brings their number down and keeps more out.' },
  fourthcanal: { ref: 'EN-68', text: 'Upper first molars often hide a second canal in one root, the mesiobuccal. Scans found it in about two out of three.' },
  lodger: { ref: 'EN-91', text: 'A tooth that still isn’t well after a root canal needn’t be lost. Cleaning the canals again is one of the choices.' },
  screw: { ref: 'IMP-20', text: 'A crown can be screwed on to an implant, so it can come off again for repairs. The usual trouble is the screw working loose.' },
  overbite: { ref: 'MAL-7', text: 'Overbite is how far the top front teeth overlap the bottom ones, up and down. Front to back is overjet.' },
  elastic: { ref: 'OAP-1', text: 'In braces it’s the wire that moves the teeth. Small elastics often tie it to the brackets.' },
  dentures: { ref: 'RPD-24', text: 'A partial denture is brushed every day, and spends the night in water so it won’t dry out and warp. Never hot water.' },
  bruxa: { ref: 'CAR-13', text: 'Teeth that rub on teeth wear down. That’s attrition, and it needs no bacteria at all.' },
  candida: { ref: 'WRL-7', text: 'Thrush is a white coat of yeast that wipes off, and leaves a red patch under it. Most white patches don’t wipe off.' },
  fever: { ref: 'ULV-9', text: 'Cold sores come back on the lips, or on gum and palate that’s tight to the bone. Canker sores prefer the soft places.' },
  lacework: { ref: 'WRL-11', text: 'Lichen planus often makes a white lace inside the cheeks. It’s no plant, and it can stay for years, so a dentist keeps looking.' },
  crater: { ref: 'ULV-4', text: 'Most canker sores are small and round, with a red ring. They usually heal by themselves in about two weeks, without a scar.' },
  shaggy: { ref: 'WRL-5', text: 'A hairy tongue isn’t hair. It’s the tongue’s own tiny threads, grown long because they aren’t being shed or brushed away.' },
  echo: { ref: 'RXQ-27', text: 'One earring can show up twice in a panoramic x-ray: once where it is, and once as a ghost. That’s why they ask you to take it off.' },
  crack: { ref: 'EN-43', text: 'A cracked tooth can hurt when you bite, or when you let go. It can mind cold and sweets too, and still be alive inside.' },
  bats: { ref: 'EN-51', text: 'A bad upper tooth can upset the sinus above it, most often on one side only. The tooth itself often doesn’t hurt at all.' },
  nerve: { ref: 'LA-68', text: 'The nerve that runs through the lower jaw ends in two branches, the mental and the incisive.' },
  platelets: { ref: 'GHE-1', text: 'When a vessel is cut, platelets stick to what’s underneath it, and then to each other, and plug the hole.' },
  mixup: { ref: 'RX-4', text: 'Acetaminophen hides in lots of medicines. The most for one day, 4,000 mg, counts all of them together.' },
  highlow: { ref: 'DM-3', text: 'Blood sugar under 70 is too low. It can make somebody shaky, sweaty, hungry, muddled or cross.' },
  gauge: { ref: 'BP-3', text: 'If the first blood pressure is high, take it again. If it’s still over 160/100, treatment that can wait should wait.' },
  storm: { ref: 'END-2', text: 'A thyroid storm is rare, and an emergency. It mostly comes to people whose overactive thyroid isn’t being treated.' },
  wisdom: { ref: 'EXO-5', text: 'A tooth that’s hard to get out can be cut into pieces first. Each piece asks less of the bone than the whole tooth would.' },
};
/* which region's wrapper has which word, in the order they read (docs/boards/game/OUTLINE.md). Where each one is hidden is ui/notice.js WRAPS */
const WORDS = [['echo', 'come'], ['papilla', 'and'], ['canals', 'see'], ['redline', 'me'], ['fair', 'I'], ['gumwood', 'kept'], ['enamel', 'your'], ['bridgeworks', 'seat']];
module.exports = { TRUE, WORDS };
