// Boards hub build configuration (BUILD_SPEC 2.1, docs/boards/ENGINE_PLAN.md section 4). Read by tools/build-boards.js,
// which writes hubs/boards/content/ from it and the units; nothing here runs in the browser. The page's own settings
// (its wording, the answered event) are in hubs/boards/index.html.
'use strict';

module.exports = {
  HUB: 'boards',                                   // core.json's hub, RPC p_hub, the widget's data-hub (BUILD_SPEC 1.1)
  TITLE: 'INBDE Hub',                              // core.json's title
  EXAM_NOTE: 'INBDE',                              // core.json's examNote: the exam's name and no date, expected or otherwise,
                                                   // until the class books it (Sam, 2026-12-31: "take out the estimated date")
                                                   // INBDE only since 2026-11-26 (Sam: "Lets do inbde only"; DECISIONS.md)
  STATE_KEY: 'boards-state-v1',                    // core.json's stateKey (and SH_HUB's)

  // Units in teaching order. A listed unit is a lecture on the hub: a 'preview' one shows as coming (its title only),
  // a 'taught' one has its notes, and its items and cases once verification has set `checked`. All 19 launch together,
  // with the game (Sam, 2026-12-05; DECISIONS.md); each unit is added here when its notes land. The engine draws Home and
  // Notes only with a lecture, so pharm and medcx are listed while still 'preview'.
  UNITS: ['pharm', 'medcx', 'perio', 'endo', 'anes', 'infect', 'prof', 'pubh', 'oper', 'pros', 'ortho', 'peds', 'oms', 'anat', 'physio', 'micro', 'gpath', 'rad', 'opath'],

  // The groups of units in Notes, the bank's panel and Home's progress (core.json's groups): the INBDE's three
  // components, each unit under the component of its home CCs (BUILD_SPEC 3.1: D&TP CC1-15, OHM CC16-38, P&P CC39-56),
  // and Foundation knowledge for the four units with no home CC (Sam, 2026-11-26: "Group name is okay"; DECISIONS.md).
  // The build fails on a published unit in no group or in two.
  GROUPS: [
    { id: 'fnd', code: 'FK', title: 'Foundation knowledge', units: ['anat', 'physio', 'micro', 'gpath'] },
    { id: 'dtp', code: 'D&TP', title: 'Diagnosis and Treatment Planning', units: ['opath', 'rad', 'medcx'] },
    { id: 'ohm', code: 'OHM', title: 'Oral Health Management', units: ['perio', 'endo', 'oper', 'pros', 'ortho', 'peds', 'oms', 'anes', 'pharm'] },
    { id: 'pp', code: 'P&P', title: 'Practice and Profession', units: ['infect', 'prof', 'pubh'] },
  ],

  ENABLED_TYPES: ['mcq'],                          // the INBDE's single best answer (the ADEX formats were dropped 2026-11-26)

  // Spaced review (BUILD_SPEC 1.5) and the daily plan's budget: not written yet. T-12 puts them in core.json (srs, plan)
  // for widget/plan.js and widget/v3.js. Budget: 12 items a day, at most 4 new, new items only while the projected
  // 7-day due load stays under 0.8 x budget per day; retirement after 3 right at the 120-day step.
  SRS: { steps: [1, 3, 7, 14, 30, 60, 120], examCap: false, v: 'boards-1', fuzz: 0.1, server: true },
  BUDGET: { daily: 12, newPerDay: 4, governor: 0.8, retireStep: 120, retireStreak: 3, retiredSamplePerMonth: 4 },

  // Exam blocks (BUILD_SPEC 1.2): seconds per item, written as core.json's mock.blocks (T-14 builds the presets).
  MOCK: { standaloneSec: 63, caseSec: 95 },

  // The full-length exam, written as core.json's mock.exam (widget/mock-exam.js) once every unit is taught: the INBDE's own
  // sections, minutes and breaks (2026 candidate guide p. 24) and its three components' shares (test specifications p. 1);
  // docs/boards/research/inbde.md 1.2 and its component table. `cc` is each component's range of clinical content areas.
  EXAM: {
    final: 'The real INBDE reports pass or fail from a scaled score, so this percentage can\'t tell you whether you would pass.',
    // Mini and Micro (Sam, 2026-12-23) are half and a quarter of it: the same 60/40 split of standalone and case questions
    // and the same pace (75 standalone or 50 case questions take 78.75 minutes at the exam's rate, so 79)
    sizes: [
      { id: 'full', name: 'Full', label: 'Full-length INBDE', sections: [
        { kind: 'standalone', n: 100, min: 105, day: 1, brk: 15 }, { kind: 'standalone', n: 100, min: 105, day: 1, brk: 30 },
        { kind: 'standalone', n: 100, min: 105, day: 1, brk: 15 }, { kind: 'cases', n: 60, min: 105, day: 1 },
        { kind: 'cases', n: 70, min: 105, day: 2, brk: 15 }, { kind: 'cases', n: 70, min: 105, day: 2 } ] },
      { id: 'mini', name: 'Mini', label: 'Mini INBDE', sections: [
        { kind: 'standalone', n: 75, min: 79 }, { kind: 'standalone', n: 75, min: 79 },
        { kind: 'cases', n: 50, min: 79 }, { kind: 'cases', n: 50, min: 79 } ] },
      { id: 'micro', name: 'Micro', label: 'Micro INBDE', sections: [
        { kind: 'standalone', n: 75, min: 79 }, { kind: 'cases', n: 50, min: 79 } ] },
    ],
    mix: [
      { label: 'Diagnosis and Treatment Planning', share: 0.362, cc: [1, 15] },
      { label: 'Oral Health Management', share: 0.42, cc: [16, 38] },
      { label: 'Practice and Profession', share: 0.218, cc: [39, 56] },
    ],
  },

  // Size limits: the build fails over these.
  CONTENT_GZIP_LIMIT: 2_200_000,               // sum of separately gzipped files in content/ (Sam, 2026-12-29: 1.5 MB to 2.2 MB for 2,500 questions; bank/reports/QB-02.md)
  CORE_GZIP_LIMIT: 80_000,                     // and core.json alone, the only content file Home waits for
  GAME_MORE_LIMIT: 106 * 1000,                // and its second script, fetched behind the first look (src/boards/pocket/more.js). 94 until going down became an operatory and a night’s end was played out where it was fought (2026-12-30); 102 until their menus became a chart and a tray in frames as sharp as the screen (2026-12-31), 103.5 used
  GAME_DESK_LIMIT: 64 * 1000,                 // the menus over the practice (src/boards/pocket/desk.js), fetched with the second script
  GAME_LOAD_LIMIT: 16 * 1000,                 // the loading screen, which comes before all of it (src/boards/pocket/load.js)
  GAME_TRIP_LIMIT: 14 * 1000,                 // the rides down to a region and home again (src/boards/pocket/trip.js), fetched behind the practice
  GAME_OPEN_LIMIT: 24 * 1000,                 // its third, the title and the opening (src/boards/pocket/open.js)
  GAME_GUIDE_LIMIT: 18 * 1000,                // the guide: what explains each new thing as it turns up, and the book in Settings, How to play (src/boards/pocket/guide.js), fetched as it opens and never waited for
  GAME_DEV_LIMIT: 24 * 1000,                  // dev mode (src/boards/pocket/dev.js), which no student ever downloads
  GAME_SOUND_LIMIT: 12 * 1000,                // what plays its sound, fetched as it opens and never waited for (src/boards/pocket/sound/player.js)
  GAME_REGION_LIMIT: 24 * 1000,               // each region's own script, fetched when a night goes there (src/boards/pocket/regions/)
  GAME_GZIP_LIMIT: 185 * 1000,                 // Crown Harbor's code, words and styles, gzipped (docs/boards/game/TECH.md). 184 until the picture learned to settle on what a GPU can keep up with (2027-01-02)
};
