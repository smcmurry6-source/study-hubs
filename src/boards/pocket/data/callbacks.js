/* What people bring up later (docs/boards/game/LORE.md, "The town remembers"). Only the build reads this file: it goes into game/talk.json as `back`. rules/memory.js writes down what you did,
   rules/talk.js facts() says what's true, and recall() there picks one: about one a visit by day, one a night from a germ.

   A line is [who says it, what has to be true, the words]:
     who     somebody by day (data/town.js, or floss); a germ at the start of a fight (`germ` is any small one, or one by name); `radio`, Quill's show, and `letter`, a former patient: both of
             those are printed in The Harbor Molar (data/molar.js)
     true    as in data/talk.js, and:
               did:box:tip   lost:calculus   beat:calculus   got:calculus (beaten after it had won)   pal:trep   close   late   won:winter   kit:hygienist   wrap:gumwood   told3   first
               old:<any of those>     more than a week ago. These land hardest, and come up first
               climb:5  wins:10  nights:25  cases:10  pets:10  gifts:5  flowers:5  friend:gingi:3     at least so many (1, 3, 5, 10, 25, 50, 100)
               put:letter:wait        one of those hangs or stands in that room.  gave:plant: a patient left one
               away                   back after a week or more, for two days.  away:30: a month
     words   {friend} is last night's new friend, {first} the first patient who was ever seen. Under 110 characters, or 170 for the two that are printed

   To add one: a line here, and if nothing knows the thing yet, a key in rules/memory.js. tools/ci/game-story.test.js plays every line into being, and holds that nobody mentions what hasn't happened.
   Never a tease about a lost night, never a question or a score, and neither disease nor trying to quit is the joke. Linwood isn't named before his time. */
'use strict';
module.exports = [
  /* ---------- who you met on the way down, and what you did about them ---------- */
  ['rosa', 'did:box:tip', 'A locked box rang, asking for you. Said you shook it. I said that didn’t sound like you. Did it?'],
  ['germ', 'did:box:bargain', 'You’re the one who put a hand in the box! It tells everyone.'],
  ['pip', 'did:box:bargain', 'You put your WHOLE HAND in a box that talks? Did it bite? Did you bite it back?'],
  ['letter', 'old:did:box:tip', 'I have been shaken. I won’t say by whom. The password is still none of your business. Yours, a box.'],
  ['dot', 'did:fairy:rest', 'Small woman in for a bun today. Wings. Said you let her sit down for five minutes. Good for you.'],
  ['germ', 'did:fairy:tip', 'Heard you asked the fairy what a molar pays. Is it forty? I’m asking for a molar.'],
  ['pip', 'old:did:fairy:tip', 'The fairy left me the right money AND a note. The note says “ask your dentist, they know my rates.”'],
  ['radio', 'did:debate:swap', 'For those following the great brushing debate: it was settled, I’m told, by a trade. It has since come unsettled. I said it would.'],
  ['fern', 'did:picker:drawer', 'I write to a man who picks mushrooms. He says someone filled his basket. He underlined it.'],
  ['rosa', 'old:did:hopeful:polish', 'A résumé came for me in the post. Small. Damp. It’s put you down as a reference.'],
  ['germ', 'did:hopeful:riddle', 'My cousin practiced for an interview with you. Hasn’t stopped talking about it. Hasn’t got the job, either.'],
  ['letter', 'old:did:hopeful:polish', 'To whom it may concern: I can start Monday. I could also have started last Monday. Yours, hopefully.'],

  /* ---------- what stopped you once, and then didn't ---------- */
  ['wes', 'got:calculus', 'That old rock sent you home once. Didn’t the second time. I cut a notch in the bench for it.'],
  ['ines', 'got:redcomplex', 'Three of them, and you went back. If you’d said, I’d have packed three of everything.'],
  ['germ', 'lost:calculus !beat:calculus', 'Old Calculus says that was close. He’s never said that about anybody.'],
  ['germ', 'beat:calculus', 'You’re the one who moved Old Calculus! He says he feels ten years lighter.'],
  ['marlo', 'told2 old:beat:calculus', 'I told the lamp about you, and the rock, and my toothbrush. It’s a good listener. It blinked.'],
  ['radio', 'lost:redcomplex !beat:redcomplex', 'Three on a raft, and one of you. I know how it ends, dear listener. You’ll like it. Go to bed.'],
  ['germ', 'beat:redcomplex', 'The three on the raft sent us a postcard. It’s wet. We think it’s nice things.'],
  ['juno', 'old:beat:redcomplex', 'Passed a raft the size of a tooth. Three aboard, all arguing. I gave them right of way.'],
  ['letter', 'old:beat:redcomplex', 'We have reached a beach. It is mostly sand. The air is fresh and we hate it. We’re staying. Yours, all three.'],

  /* ---------- how it's been going ---------- */
  ['nell', 'climb:3', 'Three good nights running, I heard. On my line we’d give you a hat for that.'],
  ['juno', 'climb:5', 'Five in a row without running aground. I don’t own five of anything.'],
  ['amara', 'climb:5', 'You had five good nights in a row, once. I kept the map from every one. They make a nice curve.'],
  ['gus', 'climb:10', 'Ten nights in a row. That isn’t luck. That’s a mechanism.'],
  ['radio', 'climb:3', 'Three good nights in a row at the practice on the harbor road. I would tell you about the fourth, but you know how I am.'],
  ['ines', 'close', 'That night you came up with hardly anything left? I’ve put more bandages in the bag. Don’t argue.'],
  ['germ', 'close', 'I saw you win one by a whisker. I haven’t got whiskers. I was still impressed.'],
  ['dot', 'old:close', 'You gave Rosa a fright, the night you only just made it up. She polished one spoon for an hour. Eat.'],
  ['marlo', 'told1 late', 'Your lamp was lit past midnight. Mine too. I waved. I don’t suppose you saw.'],
  ['quill', 'late', 'You were up past midnight and you didn’t ring in? My lines were open. They’re always open. It’s one line.'],
  ['radio', 'late', 'And to whoever has a light on above the dental practice at this hour: drink a glass of water. Good night.'],
  ['gus', 'nights:25', 'Twenty-five nights down there. Most clocks want oiling after that. Sit.'],
  ['nell', 'wins:10', 'Ten pockets cleared. I punched you a ticket for each. They’re not good for anything. They’re just good.'],
  ['radio', 'wins:25', 'Twenty-five pockets cleared, says a small bird. It was a bat. I don’t know any birds.'],

  /* ---------- friends ---------- */
  ['fern', 'old:pal:trep', 'The wriggly one has drawn a spiral in my gravel. I’ve decided it was always like that.'],
  ['kit', 'room:terrarium old:pal:gingi', 'Gingi wanted a blanket. A small one. I labeled it. Then a label for the label. We’re very happy.'],
  ['theo', 'room:terrarium old:pal:fuso', 'Fuso was holding hands with the watering can this morning. I watered around them.'],
  ['pip', 'room:terrarium friend:fuso:3', 'I held hands with Fuso for an HOUR. We were a bridge. People went round.'],
  ['germ', 'friend:gingi:3', 'Gingi talks about you all the time. It’s mostly grumbling. That’s how you know.'],
  ['trep', 'pal:trep', 'My brother went home with you! Is he eating? He never writes.'],
  ['gingi', 'pal:gingi', 'My cousin likes you. I don’t see it. Yet.'],
  ['fuso', 'pal:fuso', 'I’ve heard about your handshake. After work, maybe.'],

  /* ---------- by day ---------- */
  ['rosa', 'old:first', 'Remember {first}? First name in the new book. I went over the pencil twice, so it won’t fade.'],
  ['letter', 'old:first', 'I was your first patient. I tell people that. Nobody asks. I tell them anyway. Yours, {first}.'],
  ['rosa', 'cases:10', 'That’s ten patients in the book. I’ve had to sharpen the pencil.'],
  ['marlo', 'told1 cases:25', 'Twenty-five people through that door. I counted from the gallery. Twenty-six, with me.'],
  ['letter', 'cases:10', 'I ate an apple. A whole one, on both sides. I’m writing to say there is nothing left of it.'],
  ['dot', 'pets:10', 'That cat smells of you now. Used to smell of my bakery. I’m not hurt. Have a bun.'],
  ['pip', 'pets:25', 'I’m Floss’s second favorite. You’re first. I’ve decided to be brave about it.'],
  ['theo', 'gifts:5', 'Patients have left you five things now. I dust them on Wednesdays. Gently.'],
  ['letter', 'gave:plant', 'Is the plant alive? Mine never are. If it’s bad news, there’s no need to write back.'],
  ['fern', 'flowers:5', 'Five sore places, and flowers on every one. I counted. I don’t usually count.'],
  ['germ', 'flowers:3', 'There’s flowers where it used to hurt. We have picnics. Don’t tell anyone.'],
  ['rosa', 'put:letter:wait', 'There’s a patient’s letter up where I can read it from my chair. I know that was you. Thank you, love.'],
  ['pip', 'put:drawing:wait', 'There’s a drawing up in the WAITING ROOM. Everyone waits there. That’s basically famous.'],
  ['kit', 'put:plant:pharmacy', 'There’s a plant in here now. It’s between M and Q. I made it a label. It leaned toward it.'],

  /* ---------- the seasons ---------- */
  ['marlo', 'told1 won:winter !winter', 'That pocket you cleared while it was snowing? I still have the page. The ink froze halfway down.'],
  ['fern', 'won:spring !spring', 'You had a good night the week of the blossom. I pressed one for you. It’s inside a book about moss.'],
  ['nell', 'won:summer !summer', 'That good night of yours in summer, with every window open. We heard the cheering on the platform.'],
  ['gus', 'won:fall !fall', 'You had a grand night in the fall. I set the big clock back five minutes so it’d last.'],

  /* ---------- the story, once it has had time to settle ---------- */
  ['marlo', 'old:told1', 'The first time we met you shook my hand with a mitten on. I counted it as two hands.'],
  ['marlo', 'old:told3', 'Nobody small has come in by the rocks yet. I trim the wick anyway. It only counts if you do it every night.'],
  ['dot', 'wrap:gumwood', 'Show me that wrapper? Hm. Not one of mine. Mine don’t have anything to say.'],
  ['marlo', 'told1 old:wrap:gumwood', 'One wrapper, one word. I gave it a page of its own in the logbook, in case it gets company.'],
  ['radio', 'wrap:gumwood', 'A candy wrapper with a word in it. One word! Either it’s a message or it’s a very short book. I have not read the ending. I feel ill.'],
  /* ---------- Enamel Heights, and Dot ---------- */
  ['marlo', 'told1 did:yeti:rest', 'A very large fellow came by the rocks, asking about a mitten. Blue. It’s in the logbook, under Lost.'],
  ['pip', 'did:yeti:rest', 'You met a YETI? Are they all missing a mitten, or is it the one? I’ve got some string he can have.'],
  ['rosa', 'did:hopeful2:tip', 'That résumé’s back. Under “experience” it says “mine.” I asked whose. It says that’s the trouble.'],
  ['germ', 'did:box2:bargain', 'You’re the one who licked the box! It’s asking if you got your tongue back.'],
  ['radio', 'did:canary:tip', 'A canary has rung in to say a dentist held her sign up for an hour. She said it wasn’t straight. She said to say thank you.'],
  ['quill', 'old:did:canary:drawer', 'A canary tells me you filled her stove. We did not discuss who’s running the mine. I know, of course.'],
  ['germ', 'beat:cavity', 'You filled in the big one? I used to do my echoes in there.'],
  ['letter', 'old:beat:whitespot', 'I was hit forty times before anyone thought to give me something back. I’m nearly see-through. I mean that kindly. Yours, a spot.'],
  ['dot', 'told1 old:dot1', 'Eight tastes yesterday. I’ve put it on the wall in flour, like Marlo with his book. Don’t tell Marlo.'],
  ['dot', 'dot3', 'Cold water, first thing. I stand there and grin at it. Pip thinks I’ve gone wrong.'],
  ['pip', 'dot3', 'Mum’s got a filling and I’m not allowed to see it any more today. I’ve seen it nine times.'],
  ['rosa', 'old:dot2', 'Dot asked me about old post again. I said I’d let her know. I will let her know.'],
  ['dot', 'wrap:enamel', '“Your.” Your what? That’s neat writing. Whoever it is had somebody to teach them.'],
  ['radio', 'wrap:gumwood wrap:enamel', 'We have a second wrapper. “Kept.” “Your.” I tried them both ways round on the air. Four people rang in, and one of them was crying.'],

  /* ---------- the Canals, and Captain Juno ---------- */
  ['juno', 'juno3', 'I lay down last night, all the way flat. The ceiling’s very nice. I’d never seen it.'],
  ['juno', 'old:juno3', 'I bring people to this dock now, and they get off here. Saves me the trip to the mainland.'],
  ['juno', 'wrap:canals', '“See,” it says. One word, on a candy wrapper. I’ve had longer letters from the harbor board.'],
  ['marlo', 'told3 juno3', 'The ferry was on time this morning. I’ve had to start a new column.'],
  ['rosa', 'juno3', 'Captain Juno’s down in my book as “just passing.” Three visits of just passing.'],
  ['rosa', 'did:hopeful3:tip', 'That résumé’s back, and it’s damp. Under “can you swim” it says “we’ll see.”'],
  ['dot', 'juno3', 'Juno came in for a loaf and stayed awake the whole time. I nearly didn’t know what to do.'],
  ['dot', 'old:dot3 juno3', 'No old post turned up, I suppose? No. Well. My mother asks after the place, that’s all. She never says why.'],
  ['gus', 'juno3', 'Captain Juno’s on time now. I’ve set three clocks by it, and they all agree. It’s unsettling.'],
  ['gus', 'juno2', 'I held a magnet to your waiting-room clock. It’s still ten past four. My spoons aren’t where I left them.'],
  ['pip', 'did:swan:drawer', 'You met a swan with PEDALS? Does it know? Don’t tell it.'],
  ['germ', 'beat:lodger', 'You got the old fellow out? He owed me a chair.'],
  ['germ', 'did:box3:bargain', 'You’re the one who fell in after the box! It says the water was lovely till then.'],
  ['letter', 'old:beat:fourthcanal', 'Nobody had ever found me before. I’d got very good at it. I’ve put a light on, now. Yours, the fourth one.'],
  ['radio', 'did:troll:rest', 'A troll has asked for airtime. He says a dentist sat through all nine verses. I have heard of courage. I had not heard of that.'],
  ['radio', 'wrap:gumwood wrap:enamel wrap:canals', 'Three wrappers now. “Kept.” “Your.” “See.” I know how every film ends, and I don’t know how this one does. It’s wonderful. I hate it.'],
  /* ---------- the Bridgeworks, and Gus ---------- */
  ['gus', 'gus3', 'I woke up this morning. I’ve been waking up for years, but this time I was there for it.'],
  ['gus', 'gus1', 'I sang your clock a hymn. Two verses. It’s still ten past four, but it’s thinking.'],
  ['gus', 'gus2', 'I said sorry to your clock. I don’t know what for. It seemed like the kind of clock you’d say it to.'],
  ['gus', 'old:gus3', 'I still grind. The guard’s got a groove in it now, and I haven’t. That’s good engineering, that is.'],
  ['gus', 'wrap:bridgeworks', '“Seat,” it says, on a candy wrapper. I turned it over, in case there was a chair.'],
  ['pip', 'gus2', 'Rosa’s got TWO bowls in her bag. I asked who the other one’s for. She said “soup.”'],
  ['pip', 'did:diver:swap', 'You got him back! He’s been in the SEA. That’s two for shark now, and only one for dentist.'],
  ['juno', 'gus3', 'Gus fell asleep on the crossing. Not a sound out of him. I turned the engine down so as not to spoil it.'],
  ['dot', 'gus3', 'Gus is having the seeded loaf again. He used to say it fought back.'],
  ['rosa', 'did:hopeful4:tip', 'I’ve had a time sheet in from a germ. You’ve signed it. It says “hours: all of them.”'],
  ['marlo', 'told3 gus3', 'Gus set my lamp to turn on the minute. The ships don’t know what to do with themselves.'],
  ['quill', 'did:polisher:polish', 'A crown that size, and nobody to wear it? I know how this ends. It’s a very big king, and he did it.'],
  ['germ', 'beat:bruxa', 'You’re the one who sat with her! We’ve all been able to sleep. It’s horrible. It’s so quiet.'],
  ['germ', 'did:box4:bargain', 'The box went abroad. It’s back. It says they wanted a password there too.'],
  ['letter', 'old:beat:dentures', 'We have been put in a glass by a window, and we can see the harbor. We chatter less. There is more to look at.'],
  ['radio', 'gus3', 'And the time is now. Gus tells me I may say so with confidence. He slept through my entire show, and asked me to thank whoever did it.'],
  /* ---------- Papilla Meadows, and Fern ---------- */
  ['fern', 'fern1', 'I rinse after the inhaler now. The yeast is gone. I’d started to think of it as company.'],
  ['fern', 'fern2', 'My lichen’s still there. I looked. It’s the only one I’ve ever had that doesn’t want misting.'],
  ['fern', 'fern3', 'I came in on purpose today. Nobody dared me.'],
  ['fern', 'old:fern3', 'I brush my tongue every morning. I talk to it a little. It’s only polite, it’s listening.'],
  ['fern', 'did:box5:bargain', 'Somebody’s dug up a perfectly good box. I can always tell a hand from a trowel.'],
  ['fern', 'wrap:papilla', '“And,” says that wrapper. I like it. Most things ought to stop there.'],
  ['rosa', 'fern2', 'Fern’s down in the book twice a year, for ever. She asked if she could water something while she waits.'],
  ['rosa', 'did:hopeful5:rest', 'That résumé’s back, with straw in it. Under “weaknesses” it says “likes everybody.”'],
  ['dot', 'fern3', 'Fern came round for supper! She brought a mushroom and she didn’t let us eat it.'],
  ['gus', 'fern2', 'Fern asked me if a light can go on by itself, across the street. I said not without somebody.'],
  ['pip', 'did:barber:polish', 'A SNAIL cut his hair? How long did it take? Can he do mine on a school day?'],
  ['quill', 'did:choir:tip', 'You sang bass with the frogs! I know how that one ends. He wakes up, and there’s a rivalry.'],
  ['juno', 'fern3', 'Fern rode the ferry and spoke. To me! She said “nice water.” I’ve told everyone.'],
  ['germ', 'beat:shaggy', 'You’re the one who gave him the bath! He smells of soap. We keep not recognizing him.'],
  ['letter', 'old:beat:crater', 'You sat with me until I stopped. I am a pond now. A frog has moved in, and I am trying not to be proud.'],
  ['radio', 'fern3', 'A listener asks what that humming is, out past the meadow. It’s the wind, says everyone. I held up a finger. There was no wind.'],
  /* ---------- Echo Caverns, and Professor Quill ---------- */
  ['quill', 'quill1', 'My sinus has cleared. I said so on air. Somebody rang in and wept. It may have been a wrong number.'],
  ['quill', 'quill2', 'I bite on pencils with the other side now. The crown’s for special occasions. Toast.'],
  ['quill', 'quill3', 'I keep that last note of theirs in my head. I’d like to be wrong about it. I’m out of practice.'],
  ['quill', 'old:quill3', 'Theory fourteen. A.L. is A Lantern, and S. is Somebody’s. I can feel I’m getting close.'],
  ['quill', 'did:optician:polish', 'You’ve been to my optician! Eight eyes, and not one of them can find her keys.'],
  ['quill', 'wrap:echo', '“Come,” says that wrapper. Come WHERE? It’s the best first line I’ve read in years.'],
  ['quill', 'gus3 quill2', 'Gus has moved on to a fork, for your clock. I did say he would. He’s stopped speaking to me until spoons.'],
  ['rosa', 'did:hopeful6:tip', 'That résumé’s back, twice. It says everything on it twice. I’ve filed it twice.'],
  ['pip', 'quill2', 'Rosa’s other bowl comes back CLEAN. I asked if it was a dog. She said dogs don’t dry up after.'],
  ['nell', 'quill3', 'I heard about that note. People do come back, you know. I’ve a whole train of them, most nights.'],
  ['fern', 'quill2', 'Quill rang me at three to ask if I’d hummed something. I said it wasn’t me. I was up, though.'],
  ['juno', 'quill3', 'Quill did a whole show with a numb lip. I understood it better than usual.'],
  ['germ', 'beat:wisdom', 'You’re the one who got the old man up! He’s in four places now, and he’s asleep in all of them.'],
  ['germ', 'did:jigsaw:tip', 'You found where the bone goes! That was MY bone. No, keep it. He looks so happy.'],
  ['germ', 'did:box6:bargain', 'You shook the box! It’s telling everyone it had a sock in it. It’s never been so proud.'],
  ['letter', 'old:beat:wisdom', 'I have thought of the end of that riddle. Come by when you have an afternoon. Bring a cushion. Yours, lying down.'],
  ['letter', 'old:beat:nerve', 'Nobody has touched me in a week, and I am so calm. You may visit. Do not touch anything.'],
  ['radio', 'quill3', 'We’ll close tonight with something I can’t explain. Five notes, from a long way out. If they’re yours, ring in. If you’re small, somebody will hold the telephone.'],

  /* ---------- you were gone a while. Nobody minds ---------- */
  ['rosa', 'away', 'There you are. Your mug’s on its hook. I turned it so the handle faces you.'],
  ['marlo', 'told1 away', '“Timmy, back soon.” I wrote that every morning. This morning I got to cross it out.'],
  ['floss', 'away', 'Floss has been sleeping on your coat. There is some coat left.'],
  ['germ', 'away', 'You’re back! We thought you’d retired. Some of us cried. I had something in my eye.'],
  ['radio', 'away', 'There’s a light on again on the harbor road. I did say there would be. For once I don’t mind having given it away.'],
];
