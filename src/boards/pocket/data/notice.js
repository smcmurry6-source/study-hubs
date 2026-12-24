/* Things to notice (docs/boards/game/LORE.md): what answers a tap in a region, on the quiet stops of a night. Only the build reads this file: it goes into game/talk.json as `notice`.
   No reward, no counter, and nothing says they're there: a button has only a name, for whoever can't see the picture.
     at      [x, y, how far back: 1 is where Timmy stands (world/burrow.js)]
     needs   when it's there at all
     room    practice only: whose corner its three numbers are from, [x, y, z], as in the bake (clinic.glsl). They're there at every level of the room. By day, on the picture itself: a tap that hits nobody
     says    as in data/talk.js. Where the locals explain something, they're wrong (Gumwood's legend is the lantern) */
'use strict';
module.exports = {
  practice: [
    { id: 'chair', room: 'op', name: 'The dental chair', at: [46, 16, 50], says: ['It goes up. It mostly goes down.', 'Timmy sat in it once, to see what it’s like. It took Rosa ten minutes to get him out.', 'Somebody has written BRAVE under the armrest, where only patients can see it.'] },
    { id: 'sink', room: 'op', name: 'The sink', at: [35, 18, 8], says: ['Both taps say C. One of them is lying.', 'It drips four times and then thinks about it.'] },
    { id: 'poster', room: 'op', name: 'A picture of a tooth', at: [26, 33, 2], says: ['FLOSS THE ONES YOU WANT TO KEEP. Somebody has drawn a mustache on it.', 'It’s nobody Timmy knows. He checked.'] },
    { id: 'pane', room: 'op', name: 'The window', at: [90, 29, 2], says: ['You can see the whole harbor from here. The whole harbor can see the chair.', ['There’s a face drawn in the frost. It has very good teeth.', 'winter'], ['A bee is trying to come in. It hasn’t got an appointment.', 'spring'], ['Somebody has opened it. The whole room smells of sea and sun cream.', 'summer'], ['One leaf is stuck to the glass. It’s been given a name.', 'fall']] },
    { id: 'stool', room: 'op', name: 'The stool', at: [21, 9, 69], says: ['It spins. Timmy found that out. So did the instrument tray.', 'It’s exactly the right height for somebody else.'] },
    { id: 'bell', room: 'wait', name: 'The bell on the desk', at: [38, 17, 97], says: ['Ding. “I heard the door,” says a voice, “and before that I heard you on the path.”', 'Ding. Nobody comes. It was already your turn.'] },
    { id: 'pens', room: 'wait', name: 'A pot of pens', at: [32, 22, 95], says: ['A whole pot of pens. Every one of them is the one that doesn’t work.', 'There’s a chain for a pen. There’s no pen on the chain.'] },
    { id: 'hearth', room: 'wait', name: 'The fireplace', at: [10, 9, 58], says: ['It spits whenever somebody says “just a small pinch.”', 'The two candles are for show. The cat has seen to that.', ['Snow keeps falling down the chimney. The fire takes it personally.', 'snow']] },
    { id: 'shelf', room: 'wait', name: 'The bookshelf', at: [6, 20, 12], says: ['Every magazine is from the same month. It was a good month.', 'The crossword has been done, in pen. Every answer is TOOTH.'] },
    { id: 'fern', room: 'wait', name: 'The plant by the desk', at: [7, 13, 80], says: ['It’s plastic. Rosa waters it anyway. It has grown.', 'It leans toward whoever has had the most cavities.'] },
  ],
  gumwood: [
    { id: 'lantern', name: 'A lantern that isn’t lit', at: [62, 77, .96], says: ['“Out of oil,” says the mushroom picker. It’s full.', '“It’s bad luck,” says somebody going past. They can’t say whose.', '“Broken,” says the sign on it. It’s the newest thing in the village, that sign.', '“It never was lit,” say the old ones. The glass is warm.', 'All the others are old and sooty. This one’s wick is new.', ['Somebody trimmed it last night. Very neat work, and very low down.', 'told1'], ['There’s a bit of striped ribbon on it. It’s been tied, and tied again, for years.', 'told2']] },
    { id: 'post', name: 'The signpost', at: [-84, 27, 1], says: ['UPPER TOWN. LOWER TOWN. SNACKS.', 'One arm says THE SEA. It points straight down.', '“Gumwood, pop.” and then a lot of crossing out.', ['Someone has added: NO ROCKS PAST THIS POINT.', 'told2']] },
    { id: 'fence', name: 'The fence', at: [50, 38, 1], says: ['It’s all toothbrushes. None of them were bought.', 'One says HOTEL on the handle. One says MINE.', ['One brush in the fence is new. The note on it says SORRY, MARLO.', 'told2']] },
    { id: 'window', name: 'A round window', at: [4, 52, .8], says: ['“Floss, then brush.” A pause. “Tuesday,” says somebody else.', 'Someone in there is putting crumbs in order of size.', 'The curtain moves. The curtain says, “Nobody’s in.”'] },
    { id: 'chimney', name: 'A chimney', at: [-9, 104, .8], says: ['It smells of toast. Down here it nearly always does.', 'The smoke goes up, finds the roof of the mouth, and thinks about it.'] },
    { id: 'sign', name: 'A tooth on a sign', at: [119, 41, .8], says: ['It’s a dentist, or a very honest restaurant.', 'BACK IN FIVE MINUTES, it says. It’s been painted on.'] },
    { id: 'crates', name: 'A stack of crates', at: [100, 19, 1], says: ['FLOSS, it says on every crate. Under that, in pencil: not the cat.', 'It’s all floss. It’s knotted together. Someone has been climbing out of somewhere.'] },
    { id: 'mushroom', name: 'A mushroom that glows', at: [130, 14, 1], says: ['It gets a little brighter if you’re nice about it.', 'It hums. When you hum back, it stops to listen.'] },
    { id: 'knob', name: 'Something in the bank', at: [29, -30, 1], says: ['A doorknob. Timmy checks his pockets. It isn’t one of his.', 'A button, a key, half a pencil. This is where the things you lose come to live.'] },
    { id: 'flags', name: 'Flags across the lane', at: [84, 113, .86], needs: 'told2', says: ['Every flag says TUESDAY on one side. On the other side it says NO.', 'It’s for a festival. Everybody’s sure of that. Nobody’s sure which.'] },
    { id: 'flowers', name: 'Flowers on the path', at: [-26, 2, 1], needs: 'flowers:1', says: ['It used to be sore here. Now there’s a bee.', 'They grew overnight. Nobody planted them. Everyone’s taking credit.'] },
  ],
};
