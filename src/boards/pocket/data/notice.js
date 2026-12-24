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
  /* the legend is the miner who never came up. The rails are where all the sugar goes (docs/boards/game/OUTLINE.md, The Night Fair) */
  enamel: [
    { id: 'mine', name: 'The way into the mine', at: [20, 24, .8], says: ['“He went down for one more bag,” they say, “and never came up.” They can’t say who he was.', 'IN MEMORY OF THE MINER, says a brass plate. There isn’t a name on it. There never was.', '“He had the smallest boots in the whole mine,” says somebody. “That’s how you’d know him.”', '“You can hear him digging,” they say. It’s more like humming.', ['The lamp in there is lit. The oil’s fresh.', 'dot1'], ['There are very small footprints going in. There are very small footprints coming out. Nobody tells that part.', 'dot2']] },
    { id: 'wheel', name: 'The wheel over the mine', at: [62, 116, .8], says: ['It’s going round. It isn’t lifting anyone.', 'It squeaks on the same note every time. The canary says it’s flat.', ['It’s stopped. The whole hill is quieter, and nobody can sleep.', 'dot3']] },
    { id: 'rails', name: 'The rails', at: [-20, 5, 1], says: ['They’re shiny. Something has been using them.', 'In at one side of the mine and out at the other. There’s a sign: TO THE FAIR. There isn’t a fair.', 'Timmy puts an ear to one. It’s cold. That was the whole discovery.'] },
    { id: 'post', name: 'The signpost', at: [-74, 28, 1], says: ['UP. FURTHER UP. COOKIES.', '“Mine closed,” says one arm. Somebody has crossed out the d, and then the c.', ['It used to point at the snow and say DON’T. Now it says GO ON, THEN.', 'dot1']] },
    { id: 'snowman', name: 'The snowman', at: [100, 27, .8], says: ['It has two eyes, a green scarf and a full set of teeth. Somebody cares.', 'It has a hat, and it takes it off to nobody.', ['It’s thinner than it was. This snow isn’t good for anyone.', '!dot1'], ['It’s put on weight. Everybody’s very pleased.', 'dot2']] },
    { id: 'skis', name: 'A pair of skis', at: [142, 30, .8], says: ['One says LEFT. So does the other one.', 'They’ve been here since the last time somebody went up, and came down some other way.'] },
    { id: 'crystal', name: 'A crystal', at: [136, 10, 1], says: ['Enamel: the hardest thing in the body, and still a bit nervous around lemonade.', 'Timmy’s in there fourteen times, upside down. He waves. They all do.'] },
    { id: 'icicles', name: 'Icicles', at: [40, -20, 1], says: ['They ring if you flick them. He’s done four. A fifth, and it’s nearly a tune.', 'They drip, and then think better of it.'] },
    { id: 'hut', name: 'A window with a light in it', at: [-72, 38, .8], says: ['“Shut that, you’re letting the tooth in.”', 'Someone is knitting. It’s one mitten. It’s blue. They look guilty.'] },
    { id: 'fizz', name: 'The snow', at: [-28, -6, 1], needs: '!dot1', says: ['It fizzes. Timmy puts his tongue back in.', 'It’s eaten through a bucket. The bucket was there to measure it.'] },
    { id: 'flakes', name: 'Ordinary snow', at: [-28, -6, 1], needs: 'dot1', says: ['It’s only snow. He checked, with his tongue. He checked twice.', 'It’s settled on everything, very evenly, like an opinion.'] },
    { id: 'string', name: 'Paper snowflakes on a string', at: [112, 112, .86], needs: 'dot2', says: ['No two are alike. One of them is a duck.', 'They’re made out of old sugar bags. HEIGHTS MINE, says one, and then half a date.'] },
  ],
  canals: [
    { id: 'gondola', name: 'A gondola with nobody in it', at: [104, 24, .86], says: ['“He got out for a minute,” they say. They’re sure about the minute. Nobody can say which year.', 'It’s going somewhere. It’s taking its time.', '“It only stops for people who aren’t waiting for it,” says somebody, who’s waiting for it.', ['The seat’s been dusted. There’s a blanket on it, folded small.', 'juno1'], ['It nodded. It’s a boat, so perhaps it only bobbed.', 'juno2']] },
    { id: 'hump', name: 'The bridge', at: [24, 58, .8], says: ['It goes up, and then it goes down again. People come from all over.', 'There’s a sign: NO FISHING, NO DIVING, NO SINGING. The last one’s been scratched off. From underneath.', ['The lamp on it’s been cleaned. You can see as far as the next lamp.', 'juno1']] },
    { id: 'washing', name: 'The washing', at: [-60, 104, .86], says: ['Four socks, and a lantern. The lantern’s nearly dry.', 'It goes right across the street. They share the pegs, and nothing else since the wedding.'] },
    { id: 'poles', name: 'A striped pole', at: [-120, 24, 1], says: ['For tying boats to. Or for a barber who’s let himself go.', 'It leans. They all lean the same way. It’s the town that’s crooked.'] },
    { id: 'signs', name: 'The signpost', at: [-74, 30, 1], says: ['Two arrows, one each way. They both say STATION. There isn’t a station.', 'THIS WAY, it says, that way.', ['Somebody’s added a third one, in chalk, pointing down.', 'juno2']] },
    { id: 'belltower', name: 'The bell tower', at: [-106, 78, .8], says: ['It’s leaning on the evening.', 'It strikes nine at four. Everybody’s used to it. They have dinner twice.'] },
    { id: 'steps', name: 'Some steps', at: [128, -8, 1], says: ['They go down into the water and carry on. So did somebody’s Tuesday.', 'Every one of them was the bottom one, once.'] },
    { id: 'windows', name: 'A light under the water', at: [30, -36, 1], says: ['Somebody’s in. There’s a doorbell. It goes bloop.', 'A curtain moves. A fish looks out, and closes it again.', ['They’ve got a plant on the sill, and it’s weed, and they’re very proud of it.', 'juno1']] },
    { id: 'murk', name: 'The water', at: [-24, -22, 1], needs: '!juno1', says: ['You can’t see the bottom. The bottom would like it kept that way.', 'Timmy drops in a pebble. After a bit, somebody hands it back.'] },
    { id: 'clear', name: 'Clear water', at: [-24, -22, 1], needs: 'juno1', says: ['You can see right down. There’s a street, and a lamppost, and nineteen hats.', 'He waves. Somebody down there waves too. It isn’t him.'] },
    { id: 'church', name: 'The church with the wet doorstep', at: [140, 40, .8], says: ['The choir’s mostly bubbles. They’re very good.', 'High tide’s in the front row by ten. It never sings.'] },
    { id: 'paperboat', name: 'A paper boat', at: [66, -18, 1], needs: 'juno2', says: ['It’s made from a page of the Molar. It’s the best thing that’s ever been done with it.', 'There’s a very small passenger drawn on it, in very neat pencil. A top hat? It’s gone round the corner.'] },
    { id: 'arrow', name: 'Something scratched in the stone', at: [-24, -13, 1], needs: 'juno3', says: ['A neat little arrow. A.L., it says. And then a very small S., in somebody else’s hand.', 'The S. is lower down. Whoever it was couldn’t reach.', 'It isn’t new. There’s moss in the L.'] },
  ],
};
