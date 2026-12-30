/* The friendship scenes (docs/boards/game/FINALE.md, "Friendship"): 14 people, five scenes each, in the script's own words. Only the build reads this file: it goes into game/talk.json as `friends`. When each one
   comes is rules/friends.js's; main.js friend() plays it, and the almanac's People page has it to read again.
     t   its title      m   how it feels, for the music (as in data/story.js); warm when it doesn't say
     l   its lines, [who, words]: somebody's id, 'you', or null for what happens. tools/ci/game-friends.test.js holds every word against the script */
'use strict';
module.exports = {
  /* Fourteen years of “Visitors, none.” */
  marlo: [
    { t: 'Visitors', l: [
      ['marlo', 'Would you hold the logbook? My lace is undone.'],
      [null, 'It’s open at today. There’s a line at the bottom for visitors. It says “none.” So does every page before it.'],
      ['you', 'Is it a long way up?'],
      ['marlo', 'A hundred and four, inside. Nobody’s ever asked me for the second number.'],
      [null, 'Timmy asks what time’s good. Marlo has to look it up.'],
    ] },
    { t: 'One', l: [
      ['marlo', 'You came all the way up! I heard you stop at sixty.'],
      ['you', 'I was admiring the view.'],
      ['marlo', 'There isn’t a window at sixty.'],
      [null, 'He writes it in the book and turns it around to show. “Visitors, one.” He’s gone over the “one” twice.'],
    ] },
    { t: 'Twice past', m: 'sad', l: [
      ['marlo', 'I walked past your door this morning. Twice. It was seven yesterday.'],
      ['you', 'You wrote it down. Come in and sit.'],
      ['marlo', 'I thought I’d rather not be seen by a dentist.'],
      ['you', 'Did you light the lamp last night?'],
      ['marlo', 'Every night.'],
      ['you', 'Then put the kettle on. I’ve had days like that.'],
    ] },
    { t: 'The scarf', l: [
      ['marlo', 'This scarf comes off the night train. There’s one on my railing every winter. There’s never a note.'],
      ['you', 'Somebody’s measured your neck.'],
      ['marlo', 'I have no idea. I blink at the train when it goes by. Twice, so that it knows I’m not the timer.'],
      ['nell', 'It’s a good scarf. I’d say. From over here.'],
    ] },
    { t: 'A second cup', l: [
      ['marlo', 'None yesterday. I haven’t ruled a column for tomorrow. I’ll see what it is when it gets here.'],
      ['marlo', 'Funny word, “none.” I had one that I couldn’t stand, for fourteen years. Now I’ve got one I like.'],
      ['you', 'I could come at four.'],
      ['marlo', 'Four’s taken. So’s six. I’ve had to buy a cup.'],
    ] },
  ],
  /* She addressed the envelope. */
  dot: [
    { t: 'Research', m: 'funny', l: [
      ['dot', 'Eat that. It isn’t a present. It’s research.'],
      ['you', 'It’s very good.'],
      ['dot', 'I know it’s good. I like to watch somebody have the first one.'],
      ['dot', 'My mother did that. She’d stand there with her arms folded till you’d swallowed.'],
    ] },
    { t: 'The spoon', l: [
      ['dot', 'Pip’s put my spoon back down where I can reach it. After all that.'],
      ['dot', 'Pip says I look sad when I stretch.'],
      ['you', 'You look like somebody who wants a spoon.'],
      ['dot', 'I look like my mother. It’s the same face and it’s the same apron. Eat your crust.'],
    ] },
    { t: 'Ten to five', l: [
      [null, 'It’s ten to five in the morning, and there’s one window lit on the harbor road.'],
      ['dot', 'You as well? Come in. Watch the flour. That’s the floor.'],
      ['dot', 'I like it now. Nobody wants anything yet. It’s only me and the dough, getting on with it.'],
      ['you', 'I couldn’t sleep.'],
      ['dot', 'Then knead that. No. Like you’re sorry, but it wasn’t your fault.'],
    ] },
    { t: 'The envelope', m: 'sad', l: [
      ['dot', 'My mother wrote to somebody, once. It took her all day. So I did the envelope.'],
      ['dot', 'Nobody wrote back. She asks after the place, now and then. She’s never once said why.'],
      ['dot', 'I’ve always thought that was my fault. I put the wrong house number on it.'],
      [null, 'At the front desk, Rosa has stopped writing.'],
    ] },
    { t: 'The right number', l: [
      ['dot', 'He showed me the front of it. It’s the right number. It was ALWAYS the right number.'],
      ['you', 'He watched it go in. He never knew that it was hers.'],
      ['dot', 'She’s told me about the tooth. I knew she wouldn’t have a sore one in the house. I never knew why.'],
      ['dot', 'It’s ninety steps. I could have gone and asked. I’ve told everybody else in this town what to do.'],
      ['dot', 'Right. He’s having seconds. So are you.'],
    ] },
  ],
  /* “I always waited in the boat.” */
  juno: [
    { t: 'Just passing', m: 'funny', l: [
      ['juno', 'I’m not stopping. Is anybody using that chair?'],
      [null, 'She’s asleep before she’s all the way down. Rosa takes the phone off the hook. Timmy oils the door.'],
      ['juno', 'I was resting my eyes.'],
      ['you', 'For two hours. They looked very rested.'],
    ] },
    { t: 'Gulls', m: 'funny', l: [
      ['juno', 'There are nineteen gulls, and I’ve named every one after somebody who said I’d never run a ferry.'],
      ['you', 'That one’s got somebody’s sandwich.'],
      ['juno', 'That’s my father. He’s the one that keeps coming back.'],
      ['juno', 'He never said he’d been wrong. He came and painted the railings every spring, and he never mentioned it.'],
    ] },
    { t: 'Four times a day', m: 'sad', l: [
      ['juno', 'They’d shake, some of them, the whole way across. I’d say, “You’ll be fine.” Then I’d stay in the boat.'],
      ['you', 'Most of them were fine.'],
      ['juno', 'Four times a day. I could have gone in with one of them.'],
      ['juno', 'There’s a man coming to you at three, and he’s scared stiff. I’ll walk him up.'],
    ] },
    { t: 'A long story', m: 'funny', l: [
      [null, 'He’s in the chair, holding on to it. Captain Juno’s on a stool beside him, with her hat on.'],
      ['juno', 'So there I was, aground, on a Tuesday. Now. You’ll need to know about the gulls.'],
      [null, 'It’s a very long story. He’s so busy waiting for the end of it that he misses the end of his filling.'],
      ['juno', 'And then everybody clapped. There you are. You’re done.'],
    ] },
    { t: 'What evenings sound like', l: [
      [null, 'Somebody across the street is humming, with the window open.'],
      ['juno', 'That’s mine. That’s my tune.'],
      ['juno', 'No, it isn’t. When I was a girl I’d tie my dinghy up under this window. There was always somebody in here, closing the shutters, humming that.'],
      ['juno', 'I thought it was what evenings sounded like.'],
      ['juno', 'Shut that window. No. Leave it.'],
    ] },
  ],
  /* His brother, who is an hour late. */
  gus: [
    { t: 'Happy New Year', l: [
      ['gus', 'My brother does clocks as well. He’s over the far side of the hills. We don’t speak.'],
      ['you', 'What happened?'],
      ['gus', 'I called him up at midnight, for New Year. He said that I was an hour late.'],
      ['gus', 'I said I was NOT. That was twenty-two years ago.'],
    ] },
    { t: 'Pickles', m: 'funny', l: [
      ['gus', 'Have a pickle. It’s what I do when something beats me.'],
      [null, 'There are a great many jars.'],
      ['you', 'Does it help?'],
      ['gus', 'No. But by the time you’ve got the lid off, you’re ready to try again.'],
    ] },
    { t: 'The one he winds first', m: 'sad', l: [
      ['gus', 'I woke up at four, and it was quiet. I didn’t care for it. I went around and wound everything I’ve got.'],
      ['gus', 'I do the one nobody came back for, first. Then the rest.'],
      ['you', 'You could let that one sleep in.'],
      ['gus', 'It’s been waiting the longest.'],
    ] },
    { t: 'What to put on the card', l: [
      ['gus', 'I’ve mended my brother’s old carriage clock. I’ve wrapped it four times. What do you put on the card?'],
      [null, 'Timmy can’t think of anything either. Gus looks along the shelf.'],
      ['gus', 'That’s a good one, on that label. I’ll borrow that.'],
      [null, 'He writes it out. “Runs slow. Good company, though.” He reads it over. Then he signs it.'],
    ] },
    { t: 'An hour out', m: 'funny', l: [
      ['gus', 'It came back! He’s SET it! It’s a whole hour out!'],
      [null, 'Timmy looks at the postmark. Then he looks at the map on the wall, and the line that runs down the hills.'],
      ['you', 'Gus. It’s an hour later, where he lives.'],
      ['gus', '…We were both right.'],
      ['gus', 'What time is it there? No. Don’t tell me. I’m going to call and ask.'],
    ] },
  ],
  /* How to knock. */
  fern: [
    { t: 'Hold this', l: [
      ['fern', 'Hold this. Both hands. Don’t talk to it.'],
      [null, 'It’s a pot of earth. Timmy holds it for twenty minutes.'],
      ['you', 'What is it?'],
      ['fern', 'No idea. Most people ask that right away. You held it very well.'],
    ] },
    { t: 'A list', m: 'funny', l: [
      ['fern', 'Dot’s asked me to supper again. I’ve written down some things to say.'],
      [null, 'BREAD, says the list. WEATHER. HOW IS PIP. LEAVE.'],
      ['you', 'That’s a good list.'],
      ['fern', 'I practiced on the orchid. I never once got as far as “leave.”'],
    ] },
    { t: 'The stove', l: [
      [null, 'It’s after midnight. Fern’s at the practice door, in slippers.'],
      ['fern', 'The stove’s out in the glasshouse. I can light it, or I can hold the door. I can’t do both.'],
      ['fern', 'I’ve been standing here for ten minutes. I don’t knock.'],
      [null, 'Timmy holds the door. It’s nearly three before it’s warm in there. Nobody says very much. It’s nice.'],
    ] },
    { t: 'The stubborn one', l: [
      ['fern', 'This is off the stubborn one. It’s never flowered. I thought that it wanted quiet, so I gave it years of quiet.'],
      ['you', 'That’s a lot of quiet.'],
      ['fern', 'Pip sang at it.'],
      [null, 'There are four buds on it. One of them’s showing off.'],
    ] },
    { t: 'Across the street', l: [
      ['fern', 'He waved back. With both hands. I dropped a tray.'],
      ['fern', 'So I went over. I took the list.'],
      ['you', 'How far did you get?'],
      ['fern', 'Bread, and weather. Then it was dark.'],
      ['fern', 'There’s a moss in his gutter that I’ve only ever seen in books. He’s had it all this time, and nobody to tell him.'],
    ] },
  ],
  /* The caller who says nothing. */
  quill: [
    { t: 'Dead air', l: [
      [null, 'Timmy is on the radio, at three in the morning, between two spoons and a bat.'],
      ['quill', 'A listener asks: which is the loneliest tooth?'],
      ['you', 'The one right at the back. You have to go looking for it.'],
      ['quill', '…We’ll have some dripping.'],
    ] },
    { t: 'The last page', l: [
      ['quill', 'My mother always read me the last page first, so that I’d sleep. “They’re all right,” she’d say. “Shall I tell you how?”'],
      ['you', 'That’s a good way to do it.'],
      ['quill', 'Then there was one she didn’t tell me the end of.'],
      ['quill', 'The dog’s fine, by the way. In that book by your chair.'],
    ] },
    { t: 'The caller', m: 'uneasy', l: [
      ['quill', 'Somebody calls me, most nights. They never say anything. I can hear a chair.'],
      ['you', 'I’d have hung up.'],
      ['quill', 'I read to them. It seemed rude not to.'],
      ['quill', 'When I get to the last chapter, they hang up. Every time.'],
    ] },
    { t: 'A rubber band', m: 'funny', l: [
      ['quill', 'I tried something. I read to my caller, and I stopped before the end, and I said, “Tomorrow.”'],
      ['you', 'That’s a dirty trick.'],
      ['quill', 'They called at three on the dot. I could hear the chair being pulled up.'],
      ['quill', 'I don’t know how it ends either. I’ve put a rubber band around the last page. It’s AGONY.'],
    ] },
    { t: 'How it ends', l: [
      ['quill', 'It was HIM! Across the street, with the telephone on his knee!'],
      ['quill', 'I told the whole harbor that he’d never come back. He was listening.'],
      ['you', 'Was he angry?'],
      ['quill', 'He asked if we could finish the book.'],
      ['quill', 'So we took off the rubber band, and we read it together. No. I’m not telling you.'],
    ] },
  ],
  /* Everybody’s stop but her own. */
  nell: [
    { t: 'Kettle', l: [
      ['nell', 'Two hundred times across the country, and I couldn’t tell you what anybody’s kitchen looks like.'],
      ['you', 'Ours has a kettle.'],
      [null, 'She stays for the whole of it. She looks at it the way that other people look at mountains.'],
      ['nell', 'It clicks! At the end! Did you know that it does that?'],
    ] },
    { t: 'Knitting', l: [
      ['nell', 'I knit, between the coast and the tunnel. There’s a light on the rocks that blinks at us as we go by.'],
      ['nell', 'Nobody has to do that. So once a year I throw something off, all wrapped up. I aim for the railing.'],
      ['you', 'Have you ever asked Marlo about it?'],
      ['nell', 'About what? It’s on a TIMER.'],
    ] },
    { t: 'End of the line', m: 'sad', l: [
      ['nell', 'There’s always one who’s still on at the end of the line. I used to tell them, “Last stop.”'],
      ['nell', 'Now I say, “Is there somebody meeting you?”'],
      ['you', 'And if there isn’t?'],
      ['nell', 'Then I’m in no hurry. That train can’t go anywhere without me.'],
    ] },
    { t: 'A day off', l: [
      ['nell', 'I’ve got a day off. I’ve never had one. What do people do?'],
      ['you', 'They sit down somewhere that isn’t moving.'],
      [null, 'She tries it. She leans into the corners.'],
      ['nell', 'There’s a lighthouse I’ve been meaning to see. Is it a lot of steps?'],
      [null, 'Marlo has already got his coat on.'],
    ] },
    { t: 'All the way around', l: [
      ['nell', 'I had two on the last train. One had a tie on, and the other one was in his top pocket. They sat in the one marked KEPT.'],
      ['nell', 'I’ve dusted around a little coat on that seat for years. It still fits its owner. They were asleep before the tunnel.'],
      ['you', 'Did you wake them up for their stop?'],
      ['nell', 'I did not. They went all the way around. Nobody minded.'],
    ] },
  ],
  /* Dentist or shark. */
  pip: [
    { t: 'Bitey', m: 'funny', l: [
      ['pip', 'This is Bitey. He’s got a toothache in all of them.'],
      [null, 'Bitey is a shark. He’s made out of a sock.'],
      ['you', 'How often does he brush?'],
      ['pip', 'He’s a SOCK.'],
      ['you', 'I’d like to see him every six months.'],
    ] },
    { t: 'Hmmm', m: 'funny', l: [
      ['pip', 'I’ve written down what dentists do. One, light on. Two, “hmmm.” Three, the chair goes up.'],
      ['you', 'What’s the second one for?'],
      ['pip', 'That’s so they know you’re thinking about them.'],
      [null, 'Timmy asks if he can write that down.'],
    ] },
    { t: 'If your lamp goes out', l: [
      ['pip', 'What do you do if your lamp goes out? I’m asking for Bitey. He’s my sock shark.'],
      ['you', 'I stand still for a minute. Then I listen.'],
      ['pip', 'What for?'],
      ['you', 'Somebody. There’s nearly always somebody.'],
      ['pip', 'Bitey says okay.'],
    ] },
    { t: 'The wrong noise', l: [
      ['pip', 'There’s a girl at school who’s scared to come. She asked what it’s like, and I did the noise.'],
      ['pip', 'It was the wrong thing to do. It’s a really good noise.'],
      ['you', 'What would you want to know, if you were her?'],
      ['pip', 'That they ask you first.'],
      [null, 'She comes on Thursday. Pip holds her coat, and tells her everything just before it happens.'],
    ] },
    { t: 'Applications are closed', m: 'funny', l: [
      ['pip', 'I’ve decided. Dentist.'],
      ['you', 'What about shark?'],
      ['pip', 'Weekends.'],
      ['pip', 'Sharks don’t sit still. You can’t look inside if they won’t sit still.'],
      [null, 'Bitey lives in the waiting room now, for whoever doesn’t want to go first.'],
    ] },
  ],
  /* The book that never closed. */
  rosa: [
    { t: 'The date', l: [
      ['rosa', 'That’s the old book. You can look.'],
      [null, 'Every day has its date at the top, in pencil, for eleven years. There’s nothing under any of them.'],
      ['you', 'You kept it going.'],
      ['rosa', 'Somebody had to know what day it was.'],
    ] },
    { t: 'It was only locked', l: [
      ['rosa', 'I did the harbor’s typing, to pay the rent. I did it on that front step, when it was fine.'],
      ['rosa', 'They said, “Come in, and have a desk.” I told them that I had a desk.'],
      ['you', 'It was locked up.'],
      ['rosa', 'It was only locked.'],
    ] },
    { t: 'The wrong line', m: 'sad', l: [
      ['rosa', 'My first week, I sent a man home. I’d read the wrong line. His face was out to here.'],
      ['you', 'What did you do?'],
      ['rosa', 'I ran. In those shoes! I caught him on the dock, and I said, “That was me. Come back.”'],
      ['rosa', 'And he did. I’ve read everything twice since. I expect you’ve noticed.'],
    ] },
    { t: 'Serves two', l: [
      [null, 'She’s written out the soup for Timmy, in pencil. Carrots. Barley. A bay leaf. Don’t rush it.'],
      ['you', 'It says, “Serves two.”'],
      ['rosa', 'Does it?'],
      [null, 'She takes it back and has a look, as if it might have changed.'],
      ['rosa', 'So it does. Stir that, love.'],
    ] },
    { t: 'In pen', l: [
      [null, 'There’s a pen on the desk, still in its box. Somebody gave it to her the year she started.'],
      ['rosa', 'I’ve never liked to. You can’t erase it.'],
      [null, 'She writes, “Dr. A. Linwood. Every three months.” She blows on it.'],
      ['rosa', 'There. Now he’ll have to.'],
    ] },
  ],
  /* What he leaves for the P.S. */
  theo: [
    { t: 'Dear Mom', l: [
      ['theo', 'I write to my mother on Fridays. “Dear Mom. The plants are well. The teeth are well.”'],
      ['you', 'That’s a short letter.'],
      ['theo', 'She worries. I put the rest in the P.S.'],
      [null, 'The P.S. is four pages long.'],
    ] },
    { t: 'Tomatoes', m: 'funny', l: [
      ['theo', 'She hadn’t been in for nine years. She kept on saying sorry. So we did tomatoes.'],
      ['you', 'Tomatoes?'],
      ['theo', 'She grows them. I asked her how. By the time she’d finished, so had I.'],
      ['theo', 'She’s made another appointment. She asked what I’d like, plum or cherry.'],
    ] },
    { t: 'The big coat', m: 'sad', l: [
      ['theo', 'That man in the big coat. I left some tartar under there. It was sore, so I stopped.'],
      ['theo', 'It’s worse now. And he’d thanked me, and everything.'],
      ['you', 'Call him up. Tell him what you just told me.'],
      [null, 'He’s on the telephone for a good while. Then he comes back, and starts to lay out a tray.'],
    ] },
    { t: 'Theo’s eyebrows', l: [
      [null, 'There’s a woman in the waiting room with Theo’s eyebrows. She’s brought a plant, in case there weren’t any.'],
      ['theo', 'Mom, this is everybody.'],
      [null, 'He does her teeth himself. They talk about compost from start to finish.'],
      ['theo', 'She FLOSSES! She never told me!'],
    ] },
    { t: 'Not in the P.S', l: [
      ['theo', 'He asked me to show him how to floss. Dr. LINWOOD did.'],
      ['you', 'What did you say?'],
      ['theo', 'I said, “Sir, you taught half of this town.” He said, “Then you’ll know if I’ve gone wrong.”'],
      ['theo', 'I’ve put it in the letter. Not in the P.S. At the top.'],
    ] },
  ],
  /* First to be thanked. */
  ines: [
    { t: 'Round things', m: 'funny', l: [
      ['ines', 'Who put the mirrors in with the spoons?'],
      [null, 'Nobody says anything. Timmy has gone very still.'],
      ['ines', 'They’re both round. I can see how a person would get there.'],
      ['ines', 'I’ve made you a drawer that’s only round things. Don’t tell the other drawers.'],
    ] },
    { t: 'Four minutes', m: 'sad', l: [
      ['ines', 'At the last place, I’d hand it over before they asked. Six years. They never looked around.'],
      ['ines', 'You say thank you every single time. I worked it out. It costs us four minutes a day.'],
      ['you', 'I could stop.'],
      ['ines', 'Don’t you dare.'],
    ] },
    { t: 'Eleven things', l: [
      [null, 'There’s a noise like a very small band falling downstairs. Ines has dropped the tray.'],
      ['ines', 'Eleven things. I’ve never dropped ONE.'],
      [null, 'It’s very quiet. Timmy looks at the cup he’s holding. He thinks about it. Then he lets go.'],
      ['ines', 'That was my good cup.'],
      [null, 'It all has to be cleaned again. It takes half an hour. Somebody’s laughing, and it’s Ines.'],
    ] },
    { t: 'What comes next', m: 'funny', l: [
      [null, 'Pip’s standing on a box, holding the mirror, breathing through the mouth.'],
      ['ines', 'Don’t watch the tooth. Watch the hands. They’ll tell you what comes next.'],
      ['pip', 'What comes next?'],
      ['ines', 'He’s going to scratch his nose.'],
      [null, 'Timmy stops.'],
    ] },
    { t: 'Already there', l: [
      [null, 'On Sunday, Dr. Linwood put out his hand for the mirror, without looking. He did that for forty years.'],
      [null, 'It was already in it.'],
      ['linwood', 'Good heavens. Thank you.'],
      ['ines', 'He said it before I’d let go. I’ll have to get faster.'],
    ] },
  ],
  /* The shelf of ones that didn’t work. */
  wes: [
    { t: 'The shelf', l: [
      ['wes', 'Those are the ones that didn’t work.'],
      [null, 'It’s a long shelf.'],
      ['you', 'You could throw them out.'],
      ['wes', 'They taught me.'],
      ['wes', 'That one on the end was horrible. I learned a lot.'],
    ] },
    { t: 'Next door', m: 'funny', l: [
      ['wes', 'Found the mistake in this one?'],
      [null, 'Timmy turns the crown over for quite some time. It’s perfect.'],
      ['wes', 'There’s a dent. Left side. The tooth next door’s got one just like it.'],
      ['wes', 'The crown’s new. I thought they’d want something to talk about.'],
    ] },
    { t: 'It came back', m: 'sad', l: [
      ['wes', 'That big molar came back. It’s cracked right across.'],
      ['you', 'I didn’t leave you enough room. It was too thin. That one was me.'],
      ['wes', 'I saw it was thin. I didn’t say.'],
      ['you', 'Say, next time.'],
      [null, 'They look at it together. Then Wes puts it up on the shelf, in the middle.'],
    ] },
    { t: 'Good company', l: [
      [null, 'Gus is at Wes’s bench again. They’ve been there for an hour.'],
      ['gus', 'Nice day.'],
      ['wes', 'Is it?'],
      ['gus', 'Couldn’t say.'],
      [null, 'They go on filing.'],
      ['wes', 'Best friend I’ve got.'],
    ] },
    { t: 'A tooth with a door', l: [
      ['wes', 'Dr. Linwood brought me this. It’s been up in his attic.'],
      [null, 'It’s a molar, in old plaster, as big as a teapot. It has a chimney, and a door at the right height for a germ.'],
      ['wes', 'He never finished it. He’d only done the stairs.'],
      ['wes', 'I did the rest last night. I put a small mistake in.'],
      [null, 'Sweet moved in on Thursday. It says that the mistake’s the best part.'],
    ] },
  ],
  /* “Look again.” */
  amara: [
    { t: 'A reason', l: [
      ['amara', 'I’m testing the machine on lunch. That one’s Dot’s seeded loaf.'],
      [null, 'It looks like a night with a great many stars in it.'],
      ['you', 'Will you do me?'],
      ['amara', 'Not without a reason. That’s most of the job. Knowing when there’s a reason.'],
    ] },
    { t: 'The shape on the wall', m: 'uneasy', l: [
      ['amara', 'When I was small there was a shape on my bedroom wall. I was scared of it for a year.'],
      ['you', 'What was it?'],
      ['amara', 'My coat.'],
      ['amara', 'I got up and looked. I’ve been getting up and looking ever since.'],
    ] },
    { t: 'The good ones', l: [
      [null, 'Amara has the whole week’s pictures up on the light box. They’re only the ones with nothing wrong.'],
      ['amara', 'Nobody ever asks to see these. That one’s Marlo. There’s a gull in it. I’ve stopped asking.'],
      ['amara', 'My dad had a picture taken, once. He waited two weeks for somebody to call. It was fine. Nobody thought to say.'],
      ['you', 'Have you got everybody’s number?'],
      [null, 'They call all of them. It takes until lunch. Marlo says thank you very much, and asks if they’d like the gull back.'],
    ] },
    { t: 'Only an M', m: 'uneasy', l: [
      ['amara', 'These were in with the old crates. They’re from eleven years ago. There’s no name. Only an M.'],
      ['you', 'I can’t see anything wrong with this one.'],
      ['amara', 'No. It’s too soon. A lot of bone has to go before a picture shows it. Now look at this. It’s three weeks later, from the hospital.'],
      [null, 'It’s easy to see on that one.'],
      ['amara', 'Somebody’s written on the back of the first. “Look again.” They pressed so hard that it’s gone through.'],
    ] },
    { t: 'The new machine', l: [
      ['amara', 'I showed him the first one, with the M. I said that I’d have missed it, too.'],
      ['you', 'What did he say?'],
      ['amara', 'Nothing, for a while. Then he asked how the new machine works.'],
      ['amara', 'He put his hand in it. I said, “Have you got a reason?”'],
      [null, 'There’s a new picture on Amara’s wall. It’s a matchbox. There’s a very small pair of pajamas in it.'],
    ] },
  ],
  /* The shelf marked NOT YET. */
  kit: [
    { t: 'Not yet', l: [
      [null, 'Every bottle in the pharmacy faces front. One shelf’s empty. Its label says NOT YET.'],
      ['you', 'What’s it for?'],
      ['kit', 'I don’t know. That’s why I had to label it.'],
      ['kit', 'It makes me nervous. I dust it first.'],
    ] },
    { t: 'Read it back', m: 'uneasy', l: [
      ['kit', 'Would you read that back to me? Out loud?'],
      ['you', '“Amoxicillin. Five hundred. Three times a day.” I did check it.'],
      ['kit', 'So had I, once. I was tired. There were two bottles with nearly the same name.'],
      ['kit', 'Somebody said, “Read it back to me, Kit.” So nothing happened. I think about that nothing all the time.'],
    ] },
    { t: 'This way up', m: 'funny', l: [
      [null, 'There’s a label on Timmy’s bag. THIS WAY UP. There’s another one on his scarf. There’s one on him.'],
      ['kit', 'You were asleep on the desk. It had been a long night. I had the label maker with me.'],
      ['you', 'What does mine say?'],
      [null, 'HANDLE WITH CARE.'],
    ] },
    { t: 'The third shelf', m: 'funny', l: [
      [null, 'On the third shelf, one bottle’s facing the wrong way.'],
      ['kit', 'I’m leaving it. I want to see what happens.'],
      [null, 'They both watch it. Mason comes in, and watches it, too.'],
      ['kit', 'Nothing’s happened! I’m going to have lunch. SITTING DOWN.'],
    ] },
    { t: 'Yet', l: [
      [null, 'There’s something on the empty shelf. It’s a very big jar of striped candy.'],
      ['kit', 'Sweet didn’t want it thrown away. It made every one of those by hand. I said I had a place for it.'],
      ['you', 'What does the label say?'],
      [null, 'Kit turns the jar to face front. SUNDAYS. ONE EACH, WITH DINNER. THEN BRUSH.'],
      ['kit', 'I kept the old label. You never know.'],
    ] },
  ],
};
