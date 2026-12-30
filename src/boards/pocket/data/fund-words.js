/* The harbor fund in words: what each thing is, who asked for it and why, and what they say once it's there (data/fund.js has what it costs and what it looks like). [name, who, asking, thanks]
   MENDS: the town's own repairs, one for each gift, round and round */
'use strict';
const WORDS = {
  lamps: ['Lamps along the quay', 'nell', 'So the last ones home can see where the edge is.', 'Everybody off the last train walked home dry. That’s a record.'],
  boats: ['Moorings for two more boats', 'juno', 'Two more boats would like to come home. There’s nothing to tie them to.', 'They came in at four this morning. I know, because I was awake.'],
  stall: ['A bread stall by the water', 'dot', 'People tell me they’d eat better if I were closer.', 'Sold out by nine. You’re too thin, by the way.'],
  trees: ['Trees for the empty lot', 'fern', 'It’s a very nice empty lot. It would be a nicer full one.', 'They’re settling in. One of them is shy. Give it a week.'],
  benches: ['Benches, three of them', 'gus', 'I’ve timed how long I can stand up. It isn’t long.', 'I’ve tested all three. I tested the middle one until Thursday.'],
  telescope: ['A telescope on the landing', 'quill', 'I’ve described the stars on the radio for years. I’d like to check.', 'I was wrong about nearly all of them. It’s wonderful.'],
  play: ['Somewhere to climb', 'pip', 'It has to have a slide. It’s for everybody. I’m just first.', 'Forty times so far. A shark could do it, if you helped.'],
  lens: ['A new lens for the lighthouse', 'marlo', 'The old one’s cracked. I’ve counted who’s mentioned it. Nobody.', 'I rowed out to look at it from the sea. Then I had to row back.'],
  fountain: ['A fountain', 'rosa', 'There was a vote. It’s going to be a tooth. I’m sorry.', 'It’s a very good tooth. People throw coins in. I put them back in the jar.'],
};
const MENDS = ['A gutter on Barnacle Row.', 'The third step down to the landing. Everybody knew about the third step.', 'New wicks for the ferry’s lamps.', 'A roof for the henhouse. The hens had written in.', 'The school bell. It rings now, and Pip is furious.', 'A window at the bakery. Nobody’s saying whose ball it was.',
  'Mittens, forty pairs. No two match.', 'The station clock. Gus says it was only sulking.', 'A new rope for the well.', 'The bus shelter. There’s no bus, but people like waiting there.', 'Paint for a fence on Mill Lane. They couldn’t agree, so it’s two colors.', 'The library ladder. It was nine rungs and a crate.',
  'A stove for the net shed.', 'Somebody’s glasses. They’d like you to know they can see you.', 'The weathervane. It’s right now, and nobody trusts it.', 'Soup, all week, for anybody who wants it.'];
module.exports = { WORDS, MENDS };
