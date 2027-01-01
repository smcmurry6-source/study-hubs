# The story whole: the script for DP-18

Written 2026-12-25, and settled with Sam on 2026-12-26. **Built so far: the five films, the twelve talks, the last night, everything around them, the eight pictures past Depth 6, its songs and sounds, and the friendship scenes: all of it (DP-18a to DP-18e, [BUILD.md](BUILD.md)).** It gives the whole ending away.

[WORLD.md](WORLD.md), [LORE.md](LORE.md) and [OUTLINE.md](OUTLINE.md) say what the ending has to do. This is every word of it: five films, the last night, twelve talks, 70 friendship scenes,
39 new things people bring up, and what's on the walls afterward. In a film Timmy is "Timmy". In a talk, as in the rest of the game, the dentist is "You", and lines in italics are told by nobody.

**If you only read one part, read "The finale".** It's about ten minutes. Then read film 5, which is the end of the story.

## What Sam decided

Sam read it, had Gemini read it too, and on 2026-12-26 said yes to all six questions and to the changes picked from Gemini's notes. They're in the text below. Gemini then read it again, next to the whole game, and Sam said yes to ten more changes the same day. Those are in, too.

1. **The second clock at Gus's is Sweet's.** Linwood bought it so that Sweet would know when he was coming. It ran slow, so he left it by Gus's elbow, the day before everything went wrong. ("The other clock".)
2. **Linwood takes Maggie's letter and shuts the door.** He reads it alone in his attic with us looking on, and crosses the street by himself the next evening to ask for an appointment. He's the one who asks for help.
3. **The last night can't be lost.** The dust covers things up and never hurts anybody. Only a right answer clears it, so it's long and quiet, and it ends when it's done.
4. **We meet Maggie once,** by her oven, with two short lines.
5. **One of Linwood's teeth can't be saved.** On the last night one white cliff stays gray when the dust is gone. It comes out a few days after the story ends ("Under the pillow").
6. **The last thing in the story is the note that says "Back tomorrow. T."** Linwood's last note said "I can't come tomorrow". Film 5 comes on the third night after the clock starts, once three short talks have played. The seven talks after it are small ones, every few days.

## What there was, and what's new

| | Before | New here | In all |
|---|---|---|---|
| Things people bring up later (callbacks) | 191 | 39 | **230** (the plan asked for 200) |
| Of those, about something more than a week old | 35 | 31 | **66** (the plan asked for 60) |
| Friendship scenes | 0 | 70 | **70** |
| Films of the finale and after | 0 | 5 | **5** |
| Talks of the finale and after | 0 | 12 | **12** |
| Letters printed in the Molar (callbacks and general) | 22 | 5 | **27** |
| Quill's radio lines (callbacks and general) | 24 | 3 | **27** |

There were nearly 200 callbacks already. What was short was the older ones, which land hardest, so most of the new ones are those. Nine would have made 200.

The other twelve rooms each have five details in `data/notice.js`. After Door, one short scene per season plays in the practice by day, starting the next day. See `data/every.js` and `rules/finale.js` for the four scenes and their save keys.

## How it runs, evening by evening

It starts when all eight regions' stories are finished, in whatever order that was. Nothing in it needs all eight candy wrappers (Sweet pins up any you missed), a certain room or anybody in particular on the staff.

| When | What | How long |
|---|---|---|
| The day after the last region's film | Everybody looks across the street, and nobody says a name. Pip asks what you do **if your lamp goes out** | a line each |
| That evening | Film 1, **Across the street** | 58 s |
| The next day | **Somebody on the mat** | 27 s |
| That night | A usual night, anywhere. The attic's light is on all through it | |
| The next evening | Film 2, **The mail**, then **In the chair** | 47 s and 27 s |
| That night | **The last night**, and film 3, **The way home** | a usual night's length, and 51 s |
| The next day | Film 4, **Ten past four** | 46 s |
| The three days after | **Polite**, **The doorsteps**, **Lamps**, one a day | under 45 s each |
| That third night, in Gumwood | Film 5, **Every window**: the end of the story | 46 s |
| Every few days after that | Seven more small talks (**Under the pillow** is the first), and the fifth scene with each friend | under 45 s each |

Film 2 and the talk after it come to about 74 seconds between questions, which is more than the plan's 45. There's a button to press between them, and all of it can be skipped.

## The finale

### The day before: everybody looks across the street

One line each, by day, for whoever's in. Nobody says who lives there.

- **Marlo:** There’s one window I never logged, because it’s none of my business. I logged it last night. It’s lit.
- **Dot:** They call her Maggie Never-Stops. This morning my mother stopped, and looked out of the window.
- **Captain Juno:** Nobody for the mainland this morning. So I looked at the houses. One of them looked back.
- **Gus:** Somebody ought to go and knock. I’m not saying where. I’m only looking out of the window.
- **Fern:** The light was on all night, across the street. I waved with both arms. You’d do it better. You’ve got a lamp.
- **Quill:** Nobody called last night. Somebody always calls, and says nothing. I read to the dial tone.
- **Nell:** I sold somebody small a ticket, one way, for tonight’s train. It asked me what street you’re on.
- **Pip:** I asked who A.L. is, and everybody looked out of the window. Even Gus.
- **Rosa:** I’ve dusted that drawer twice today. Ask me this evening.

### Film 1: Across the street

The evening after everybody looked across the street. 16 beats, 76 words, 58 seconds.

1. *The practice, evening. Timmy has his headlamp on, ready to go down. The window by the desk is open a crack, as it is every evening. For once Mason hasn’t gone out of it. Mason is sitting under it, looking at Timmy.*
2. *Rosa has her coat on, and her bag is open.*<br>**Timmy:** Two bowls, Rosa.
3. *She doesn’t look up from the lids.*<br>**Rosa:** One’s mine. The other goes across the street. It has for eleven years.
4. *She takes the envelope from inside her coat.*<br>**Rosa:** I never put it in with the soup. What if he’d sent it back?
5. *She puts it in his mitten.*<br>**Rosa:** It isn’t ours to open. We can carry it, though.
6. *The street. Mason crosses it, tail straight up, without looking either way. Timmy follows with the envelope. The house opposite is dark but for one window at the very top.*
7. *On the front step there’s a bowl, upside down, clean. She puts the full one where it was.*<br>**Rosa:** He washes the bowl. I’ve always counted that as talking.
8. *Timmy knocks. The knocker comes off in his mitten. Upstairs, the light goes out.*
9. *Timmy holds the knocker behind his back.*<br>**Rosa:** Give it a minute.
10. *Nothing. The sea. Then the light comes on again, and there are feet on the stairs, a lot of stairs.*
11. *The door opens as wide as a cat. An old man in a cardigan is looking at the floor, because that’s where his visitors are. Mason walks in as if it were any other evening.*<br>**Dr. Linwood:** There you are, Floss.
12. *He looks up, and sees the rest of them.*<br>**Dr. Linwood:** Oh. That’s my lamp.
13. **Timmy:** It was on the hook.
14. *He says it kindly. The door has started to close.*<br>**Dr. Linwood:** I don’t see patients.
15. *Timmy holds the envelope up as high as he can.*<br>**Timmy:** No. This came for you.
16. *Dr. Linwood takes it. He doesn’t read the front. He smells it. Then the door closes, very gently, and the light at the top of the house stays on.*

### Somebody on the mat

The day between “Across the street” and “The mail”.

- **Rosa:** There’s somebody here for you. Watch where you step.
- *It’s Sweet, on the mat, with a suitcase. The suitcase is a matchbox.*
- **Sweet:** The train stopped, so I got on. Is that his light?
- **You:** That’s his. I could take you over.
- **Sweet:** He said he couldn’t come. I’ll wait till he can.
- *Timmy moves the desk lamp over by the window. Sweet sits under it all evening on the matchbox, and watches.*

### Film 2: The mail

The evening after that, once a usual night has been played in between. 12 beats, 79 words, 47 seconds.

1. *An attic, late, lit by one lamp. A small old radio, and a telephone. An armchair, and beside it a very small chair, empty. The envelope is on his knee, still shut. Mason is on the envelope.*<br>**Quill, on the radio:** It’s past three. If you’re awake, so am I.
2. *He’s telling the cat. Out of the window, across the street, is the practice, and the slot in its front door.*<br>**Dr. Linwood:** Every letter went in at that door. I thought I knew what they said.
3. *The letter fills the picture. It’s in a round, floury hand, and it’s dated the spring after he closed.*<br>**Maggie:** I’m fine, Abe. I was never angry.
4. **Maggie:** It was one tooth. You looked after all the others.
5. **Maggie:** Come and see me. I kept your seat, by the oven.
6. **Maggie:** You’ll be thin by now. Eat something.
7. *He turns it over. There’s nothing on the back. He turns it over again, and starts from the top.*
8. *The next evening. Dr. Linwood is on his own front step in a tie, and a coat buttoned up wrong. It’s a narrow street. It takes him a while. Every curtain on it moves, and nobody comes out.*
9. *He reaches for the practice’s front door, and the handle comes off in his hand.*<br>**Dr. Linwood:** It always did that.
10. *The front desk. A matchbox is standing open on it, under the lamp. The door swings in, and the matchbox slides shut, from the inside.*
11. *He’s holding the door handle in one hand and his hat in the other.*<br>**Dr. Linwood:** I’d like to make an appointment.
12. *She turns the new book around so he can see. His name is in it, in pencil, on every page since the day Timmy opened.*<br>**Rosa:** You’re down for tonight. I’ve put you down for every night.

### In the chair

Right before the night. Its face is Dr. Linwood’s, and he has the eight faces every teller has.

- **Dr. Linwood:** I’ve never sat in it this way around. That light’s very bright. I must apologize to a lot of people.
- **Dr. Linwood:** Maggie had a sore tooth. I told her it could wait. It couldn’t. I haven’t held a mirror since.
- **You:** I missed a canal this year. It was hiding. I went back the next night, and it was still there.
- **Dr. Linwood:** You went back.
- **Dr. Linwood:** What have you put, on my chart?
- **You:** “Weather, poor. Patient, trying.”

### The last night: Linwood's

*A small, dusty copy of everywhere you've been. It's very quiet.*

On tonight's sheet: **Dr. Abe Linwood. Last seen: eleven years ago. He knows.** Sweet is in the bag.

- **There's no boss, and it can't be lost.** What you're up against is **The Dust**. What it does, on its bubble, is "Settles." Each turn it covers one instrument in your hand, and a right answer blows it off again. It has no attack.
- **Block, Numb and healing still do something.** Block keeps the dust off your hand: it settles on that first. Numb holds it up in the air for a turn. Healing counts as clearing, since there's nobody down here to patch up. So a bag built on any of them still works.
- **One long fight of eight layers,** each a region in miniature, gray until its layer is cleared and then in color again. There's no fork, no peddler and no stranger. It should come to about as many questions as a usual night; the simulator can set the numbers, the dust's included.
- **Every friend helps for one turn.** The town is out in the waiting room. Rosa lets them in one at a time, once he's nodded, so each voice comes from a long way up. Three you once fought down here come too, as themselves: Old Calculus, Bruxa and Old Wisdom. The other four stay home, so it doesn't get crowded.
- The germs who made friends with you all help at the camp, and tonight's helper still does its own small thing.

| | What you see | Who helps from above | What it does (a proposal) | Who turns up below |
|---|---|---|---|---|
| 1 | **Gumwood.** A lane of trees no taller than matches, gray all over. In the middle is a lantern, unlit. | **Marlo:** “Nine seconds dark, one bright. I’ll do it the other way around tonight.” | The light holds: every covered instrument in your hand is uncovered. | **Old Calculus.** “Eleven years? Amateur. Move over. I’ll do this side.” |
| 2 | **Enamel Heights.** White cliffs, knee high. The dust has drifted like snow, and it isn’t snow. When it’s gone they’re all white again but one, near the back. That one stays gray. | **Dot:** “I’ve blown flour off worse than this. Stand back.” | Blows: clears a third of the layer at once. | Nobody. |
| 3 | **The Canals.** A dry canal, and a gondola the size of a bean, tied up neatly. | **Juno:** “There’s always a fourth one. Left a bit. Left. There.” | Shows the next two instruments you’ll draw, and you pick one now. | Nobody. |
| 4 | **Bridgeworks.** A small wharf with one plank gone. There’s a crown on it, just the right size for nobody. | **Gus:** “Hold it still a while. Keep it company. It’s mostly that.” | Nothing gets covered this turn or next. | **Bruxa.** Doesn’t wake up. She turns over in her sleep, and a whole drift slides off. |
| 5 | **Papilla Meadows.** A gray meadow with one tall mushroom. It has its mouth open, waiting for a note. | **Fern:** “Don’t pull. It’ll let go when it’s ready.” | Set instruments work twice this turn. | Nobody. |
| 6 | **Echo Caverns.** A cave about as big as a closet. Say hello, and nothing says it back. | **Quill:** “I won’t say how it ends. I honestly don’t know.” | The next right answer counts twice. | **Old Wisdom.** “Is it a riddle? No? Pity. I’ll push, then.” |
| 7 | **The Red Line.** A platform as long as a ruler. The timetable’s blank. | **Nell:** “It’s a request stop. Somebody’s requesting. Go on.” | One more energy, this turn and next. | Nobody. |
| 8 | **The Night Fair.** A very small tent, one string of bulbs, all out, and a bench with two seats. It’s the first fair, from long before the big one. | **Pip:** “You can do it! I’ve SEEN you do it! It was MY tooth!” | Everybody helps at once: each friend from above, a little. | **Sweet.** “I’ll do this one. It’s ours.” |

What’s said on the way, one line at a time, over their heads:

- (On the way down) **Dr. Linwood:** Who’s that in your bag?
- **Timmy:** A friend. It’s shy.
- **Dr. Linwood:** They usually are.
- (Gumwood) **Sweet:** It smells like him.
- (Enamel Heights) **Sweet:** He never could dust.
- (Enamel Heights, by the gray one) **Timmy:** That tooth’s not coming back.
- **Sweet:** He’ll want to keep it.
- (Bridgeworks) **Sweet:** He kept all of it. Look. He kept every place we went.
- (Echo Caverns) **Sweet:** He got old without telling me.
- (The Night Fair) **Sweet:** There’s our seat.

**As built (DP-18b),** where it differs from the table or says more:

- A wrong answer leaves what's there, so the dust piles up, and one you were sure of lets one more in. Two instruments are always left to play.
- Whoever helps from above comes as you start on a layer, or once it's nearly half gone, and always before it's clear. Whoever is down there comes second, and pushes: a quarter of the layer.
- A layer that takes more than two turns gets a hand every turn from then on, so nobody is stuck in one.
- Dot clears a third. Juno's two are to pick from now. Fern makes set instruments work twice, or makes your next one free if none is set. Quill's answer counts twice for healing and the run, and is paid for once. Pip blows off what's settled, gives one energy and clears a sixth. Sweet does all that's left.
- It comes to 14 to 22 questions for most people. A usual night is about as long.

**Halfway, a camp.** Whoever works for you has something to say, and the bag is filled again:

- **The Lamplighter:** I’ve lit one like this. A long time ago. There were two of them.
- **Rosa:** The kettle’s on. It’ll be on when you come up, too.
- **Theo:** Little and often.
- **Ines:** Next one’s already in your hand. Look down.
- **Wes:** I made you a spare. I made you nine.
- **Amara:** There’s nothing behind you. I’ve looked. Keep going.
- **Kit:** Left pocket. No. The other left.
- **The germs who made friends with you:** (no words) They’ve all come. Every one has brought a very small blanket.

### Film 3: The way home

As soon as the last of the dust is gone. 16 beats, 58 words, 56 seconds as built, with five gold notes going up as he hums them.

1. *The very bottom. A bench with two seats, one of them very small with a step up to it, both swept. Timmy’s headlamp flickers, and goes out. It’s completely dark.*
2. *Two small eyes.*<br>**Sweet:** It’s all right. This is when he hums.
3. *Nothing. It’s very quiet. Something drips.*
4. *The two eyes look down.*<br>**Sweet:** It used to be.
5. *The practice, late. He’s in the chair, in a paper bib. The door to the waiting room is open a crack. They’re all out there behind magazines, not reading: Marlo, Dot, Juno, Gus, Fern, Quill, Nell, and Pip in pajamas.*<br>**Dr. Linwood:** How long have they been down there?
6. **Rosa:** A good while.
7. *He looks at the ceiling. Then he shuts his eyes.*<br>**Dr. Linwood:** It’ll be dark by now.
8. *He hums. Five notes, the right way around, not very well, flat on his back. One piano, a long way off, plays them with him.*
9. *Down below, somebody very small is already running. It doesn’t need a lamp. It has Timmy by the mitten.*
10. *Timmy, his usual size again, holds out one mitten. Sweet is standing in it.*<br>**Dr. Linwood:** You haven’t grown a bit.
11. **Sweet:** I had stilts.
12. **Sweet:** You said you couldn’t come tomorrow.
13. **Dr. Linwood:** No.
14. *Out in the waiting room, nobody turns a page.*<br>**Sweet:** What about the day after?
15. *He puts one finger down on the edge of the mitten, the way you would for a bird.*<br>**Dr. Linwood:** I should have come the day after.
16. *Sweet takes hold of the finger with both hands, and doesn’t let go of it.*<br>**Sweet:** I kept your seat.

### Film 4: Ten past four

The next day, the first time you’re at the practice. 14 beats, 58 words, 46 seconds.

1. *The waiting room, full of people pretending to have appointments. Gus is up a stepladder at the clock, which says ten past four. He has a feather.*
2. *He’s in the doorway, with Sweet in his top pocket.*<br>**Dr. Linwood:** There’s nothing wrong with it.
3. **Gus:** I sang to it.
4. *Gus comes down the ladder, one step at a time.*<br>**Dr. Linwood:** I stopped it. The day I locked the door.
5. **Gus:** I said sorry to it.
6. **Dr. Linwood:** That should have been me.
7. *He opens the glass, reaches in behind, and pulls out a wooden peg.*<br>**Gus:** I saw that peg. I thought you had a reason.
8. *He puts one finger on the pendulum, and lets it go. It ticks. Everybody listens to it, all of them, as if it were a very good song.*
9. *The bakery, just before closing. An old woman with flour to the elbows has her back to the door. By the oven there are two chairs. One has a cushion on it, and nobody has sat on that cushion for eleven years.*
10. *The bell over the door is still going.*<br>**Dr. Linwood:** I’m late, Maggie.
11. *She hasn’t turned around. She’s already cutting the bread.*<br>**Maggie:** You’re thin. Sit down.
12. *He’s in the seat by the oven, with his coat still on. She’s looking at his top pocket.*<br>**Maggie:** And who’s this?
13. **Dr. Linwood:** This is Sweet. I should have said so years ago.
14. *Maggie thinks about it. Then she turns an eggcup upside down beside his plate, and dusts it off, for a seat.*

## After

Three talks, one a day, and then the film that ends the story. The game goes on after it, with Depths, moods, visits, and something small every few days: seven more talks first.

### Polite

The day after “Ten past four”.

- **Sweet:** Your note said it wasn’t me.
- **Dr. Linwood:** It wasn’t.
- **Sweet:** I thought you were being polite. I folded it up small, to keep, and somebody lay down on it.
- **Dr. Linwood:** I’d hurt somebody. I thought I’d better stop before I did it again.
- **Sweet:** Did you do it again?
- *He looks at Sweet for quite a long time. Then he moves his chair, so that they can both see out.*

### The doorsteps

The second day.

- **Sweet:** I thought that if every mouth was sweet, nobody would ever have to leave home.
- **You:** It got so sweet that they all had to leave.
- **Sweet:** I know. I’ve got a broom.
- **Pip:** I’m holding the bag. We’ve done nine doorsteps. I’ve only eaten none.
- **Sweet:** I say sorry at every one. The lady at the bakery said sorry back. I don’t know what for.
- **You:** Which street’s next?

### Lamps

The third day.

- *There’s a list up at the bakery. LAMPS, it says. It has every day of the week on it, and somebody’s name by each.*
- **Dot:** Somebody ought to be up, when you’re down there. It isn’t a fuss. It’s a schedule.
- **Marlo:** I asked for Mondays. Then I asked for all of them. We settled on Mondays.
- **Dot:** My mother’s down for Sundays. Him as well. They bicker. It’s lovely.
- **You:** You don’t have to do that.
- **Dot:** No. We don’t. Eat your bun.

### Film 5: Every window

That same night, as you go down. That night’s path is always Gumwood. It’s the end of the story. 11 beats, 44 words, 46 seconds.

1. *The headlamp on its hook. Timmy takes it down, and turns it over. A.L., in the band. And beside it, very new and rather wobbly, a tiny S. and a T.*
2. *Sweet is on the desk, holding a pin behind its back.*<br>**Sweet:** It was like that when I got here.
3. *He’s in the doorway of the back room, with his glasses on his head, looking for his glasses.*<br>**Dr. Linwood:** Mine was crooked, too.
4. *She isn’t putting her coat on.*<br>**Rosa:** Off you go, Doctor. We’ll leave a light on.
5. *The street from the very first evening. The same street, the same tune. The windows light, one after another, all the way down to the water: the bakery, the clock shop, the glasshouse, the ferry, the attic with its curtains open.*
6. *The top of the lighthouse. He’s writing it down.*<br>**Marlo:** “Weather, clear. One small light, going down. Keeper, waiting up.”
7. *The lighthouse blinks. Five times, in time with the tune.*
8. *Gumwood. The lantern nobody lights. Sweet is on a stool beside it, tying the ribbon again. The wick is new.*<br>**Sweet:** I left it dark, so he’d notice.
9. *He holds out a match.*<br>**Timmy:** He noticed. Want to light it?
10. *It lights. All along the lane, doors open. There are a great many small people out there, and nobody is running.*
11. *Timmy pins a small, tidy note to the post, low down, and goes on along the path. The picture stays with the note. “Back tomorrow. T.” Under it there’s a tiny S. Then the name of the game, and every window lit.*

The seven after it, one every few days:

### Under the pillow

A few days after the end of the story. The gray tooth came out the day before.

- **You:** I’m sorry about yesterday’s. I couldn’t save that one.
- **Dr. Linwood:** I know. I’d have taken it out as well.
- **Dr. Linwood:** I put it under my pillow, for a joke. I’m seventy-five.
- *There was a coin this morning. The note with it says, “Break’s over. First one back. No charge for the wait.”*
- **Dr. Linwood:** What’s next, for the rest of them?
- **You:** Three months. I’ll write it down. Then I’ll come and knock.

### Soup

A few days after that.

- **Dr. Linwood:** Four thousand bowls of soup, Rosa. I worked it out.
- **Rosa:** You washed four thousand bowls. I had the easy half.
- **Dr. Linwood:** I used to stand behind the door until you’d gone.
- **Rosa:** I know. I used to go around the corner, and count to ten.
- **Dr. Linwood:** It needed salt.
- **Rosa:** Eleven YEARS, Abe.

### The other clock

A few days after that.

- **Gus:** Nobody came back for this. I’ve kept it wound. It runs slow.
- **Dr. Linwood:** It’s Sweet’s. I bought it so that Sweet would know when I was coming.
- **Dr. Linwood:** You were asleep at the bench, Gus, so I left it by your elbow. I was going to take it down the next night.
- *Sweet listens to it, with its whole head.*
- **Sweet:** It’s still going.
- **Gus:** Well. Somebody might have come.

### The job

A few days later. For somebody who never met the germ with the résumé, the first line does the introducing.

- *There’s a very small germ at the desk, in a tie, with a very damp piece of paper.*
- **Rosa:** It says here that you’re punctual, you like everybody, and you’ve been fired once. Out of a cannon.
- **The germ:** I went very far.
- **Rosa:** I want somebody to open the mail, the day it comes. And there’s eleven years of his. He’ll open those. You hand them over.
- **The germ:** I can start Monday. Is it Monday?
- **Rosa:** It can be.

### Sunday

The next Sunday. In the Library if it’s built, on the waiting-room sofa if it isn’t.

- **Dr. Linwood:** I was told there’d be three of you. I’ve counted eleven, and a cat.
- **Dr. Linwood:** First lesson. Never say that it can wait. Say when you want to see it again.
- **Dr. Linwood:** Then write it down. Then see it again.
- **Pip:** What if you forget?
- **Dr. Linwood:** Then you go and knock.
- *Sweet is on the shelf behind him, holding the chalk.*

### The new management

Once there’s a Terrarium, or on the window box if there isn’t.

- **Sweet:** I’m in charge of the terrarium now. Fern asked me. She said please, to a plant, and I was near it.
- *There’s a sign by the door, at three inches high. WAY IN, it says. On the back it says WAY OUT, just as big.*
- **You:** What are the rules?
- **Sweet:** Take off your boots. Leave a note if you go.
- **Sweet:** That’s it. I had forty rules yesterday, and nobody came in.

### Your door

The last one.

- **You:** This came off your front door. I’ve been meaning to say.
- **Dr. Linwood:** I wondered. I thought it was the wind.
- **Dr. Linwood:** And I’ve still got your handle. I could fix it. I’ve known how since the week I opened.
- **You:** Leave it.
- **Dr. Linwood:** It’s your door. I’m only here on Sundays.
- *He puts the handle back the way it was, not quite tight, and pats it.*

### By day, from then on

**Dr. Linwood,** in the Library, or on the sofa until there is one:

- I come in on Sundays. And Tuesdays, to get ready for Sundays.
- Is that my old chair? No? Good. It was a terrible chair.
- I was your age when I opened. I was your height, too, on some nights.
- Mason, is it? It suits the cat. I was very tired when I picked Floss.
- You found the third screw along? Still loose? Good. I’d worry, otherwise.
- The miner with the small boots was Sweet, in a thimble. We only went in for the sugar.
- We got out of that gondola to look at the moon, and walked home. We never did go back for it.
- The big crown? Sweet had it made for my birthday. Sweet has never been good at sizes.
- People say the mushroom hums because of the wind. It practiced for a whole summer. Give it some credit.
- I sat down in the bakery at four, and it was nine. Nobody had asked me anything. It was wonderful.
- Rosa’s put me on the wall chart. Every three months. In pen. *(once Rosa’s fifth scene has played)*

**Sweet,** at the Terrarium, or on the window box:

- I can see his window from here. He can see mine.
- I’ve been to all the doorsteps. There were two hundred and six. Marlo checked. *(after “The doorsteps”)*
- There’s a trick to waiting. You have to do something with your hands.
- He came at ten to. I had the kettle on by a quarter to. So I was early, too.
- I had three thousand bulbs and one ladder. Now I’ve got one lamp, and it’s plenty.
- I kept the stilts. For shelves.
- You were short a few of my wrappers. I had spares. I had a great many spares. *(only if some were never found, after “The doorsteps”)*
- Somebody asked for me by name this morning. I went out and came in again, so they’d do it some more.

**When one stops by the other:**

- **Dr. Linwood** to **Sweet:** “Would you like the window seat?” “You ALWAYS ask that.” “You always want it.”
- **Dr. Linwood** to **Gus:** “Is that clock fast?” “It’s you. You’re slow.” “Good company, though.”
- **Quill** to **Dr. Linwood:** “You’re my fourth listener.” “You read me nine books.” “And?” “I hung up nine times. I’d like to hear the rest.”
- **Pip** to **Sweet:** “Can I have a turn on your stilts?” “They’re shelves now.” “Can I have a turn on your shelves?”
- **Dr. Linwood** to **Rosa:** “Is there any soup?” “There’s a table, Abe. You can sit at it.”
- **Fern** to **Dr. Linwood:** “There’s a fern in your attic.” “It’s eleven years old. I talk to it.” “I know. It told mine.”
- **Captain Juno** to **Sweet:** “I got that tune under this window, when I was a girl.” “Which way around?” “The right way. It was a good evening.”
- **Sweet** to **Marlo:** “Did you see me, up the hill?” “I put you down as ‘company.’” “Is that good?” “It’s the best page in the book.”

### Things to read, and things that have changed

| Where | What |
|---|---|
| The list at the bakery | LAMPS (for when Timmy’s down). MON: Marlo, will be exact. TUE: Gus. WED: Juno, if awake. She’ll be awake. THU: Fern, but don’t knock. FRI: Quill, from three. SAT: Nell, in passing: look for a train. SUN: M. and A.L. They’ve been told to share. |
| The practice’s front door | T. TOOTH, DENTIST. Under it, on a new board, in a tidy hand: A. LINWOOD, SUNDAYS. Under that, at three inches high: S., TERRARIUM. KNOCK LOW DOWN. |
| The board of wrappers | The morning after “The doorsteps”, Sweet has pinned up any you never found, very neatly, and a little too low. So the message is whole for everybody. The almanac still counts only the ones you found. The four-line letter is pinned beside it. Somebody has drawn a line, in pencil, from “come and see me” to “come and see me”. |
| The step across the street | A pot of something green, with a label: FROM FERN. NO NEED TO SAY ANYTHING. |
| The seat at the Night Fair | The ribbon’s gone. The card says OURS. |
| The poster at the Night Fair | The older one underneath, with two names on it: somebody has unfolded the second. |
| The Red Line’s map | The stop is printed now. Under it, in crayon, somebody has added: REQUEST STOP. JUST ASK. |
| The back of Echo Caverns | Say good night, and it comes back in a big voice, and then a very small one, and then yours. |
| The crates in Gumwood | FLOSS, they still say. Under that, in the same pencil: not the cat. And under that, newer, and much lower down: that’s Mason. |

### The Harbor Molar

Headlines, one an issue, in this order:

- **Clock starts.** The clock at the dental practice was seen to move at about ten past four. Gus says that he had nothing to do with it, and has asked us to print that large.
- **Doctor sees dentist.** It had been eleven years. Asked how it went, Dr. Linwood opened his mouth and showed us. This paper has never been so moved by a molar.
- **Candy leaves doorsteps.** It is going the same way it came, at night, by hand. This time there was a note with it. The note says sorry, two hundred and six times.
- **This paper apologizes.** We said for eleven years that the house on the harbor road was empty. We knew that it wasn’t. We never knocked. We have now. He takes two sugars, and he isn’t having them.
- **Lamp in window.** It’s there every night the dentist goes down. We asked whose idea it was. Everyone pointed at somebody else, and then went to check the oil.

Small ads. Each is the last word of something that has been running all along:

- LOST PROPERTY: we have one top hat left. It fits nobody. It has never fit anybody. It’s yours, S., if you want it. *(The top hat in the Canals’ paper boat and on the Ringmaster)*
- KEPT: two seats, by the oven. We know who we are. *(Follows the serial, whose last part is “Of course it is”)*
- LOCKED BOX has been given its password by Dr. Linwood, who wrote it down eleven years ago and has only just found the drawer. LOCKED BOX isn’t telling. *(The locked box)*
- NOTICE: it’s Wednesday. Signed, One Who Knows. NOTICE: it is NOT. Signed, The Other One. BOTH are very happy. The Editor. *(The two papillae)*
- DENTIST OR SHARK: applications are closed. The successful candidate is seven and a half. The shark was very gracious. *(Pip’s decision)*
- TOOTH FAIRY: back at work, all hours. Has had a nice long sit. *(The fairy’s break)*
- THE MAIL behind the practice’s front door has been opened, all eleven years of it, by the man it was addressed to. Most of it said “hope you’re all right.” *(The drift of old mail)*

## Every thread, and where it closes

| Thread | Where it was left | Where it closes |
|---|---|---|
| The unopened letter | In Rosa's drawer, somewhere warmer | Film 1 (carried), film 2 (read) |
| Dot asking about old post | "I will let her know" | Dot's fourth and fifth scenes: she wrote the envelope. The fifth says why there's never a sore tooth in Maggie's house, too |
| The five notes | Played forward by Pip; Sweet takes the mask off | Film 3: he hums them, and Sweet runs home. Film 5: the lighthouse blinks them. Juno's fifth scene: where she got them |
| Gus's fifth note | His mantel clock chimes four and stops | Film 3 plays all five. From then on his clock chimes five, and he says so |
| The candy wrappers | *Come and see me I kept your seat* | Film 2: Maggie's third line says the same thing. Film 3: Sweet says it. Then Sweet pins up any you never found, and somebody draws the pencil line on the board |
| A.L. and S. | S. is Sweet; nobody has said who A.L. is | Film 1 ("That's my lamp"), film 4 ("I should have said so years ago"), film 5 (the T.) |
| "I can't come tomorrow" | The last note, pinned low down | Film 3 ("What about the day after?"), "Polite", and film 5's note |
| The stopped clock | A spoon, a magnet, a hymn, an apology, a fork, a timetable, a whistle | Film 4. He'd stopped it by hand. (And a feather) |
| The second clock | On Gus's shelf, wound for eleven years | "The other clock" |
| Where Mason goes | A bell, going up the harbor road | Film 1: "There you are, Floss." It's the only time anybody says it |
| "Not the cat" | The crates in Gumwood | The same line in film 1. The crates get a third line afterward |
| Rosa's soup | Two bowls, one washed | Film 1, "Soup", and Rosa's fourth scene |
| The light in the attic | It went out, and came on again | Film 1 does it once more. Fern's fifth scene |
| The kept seat | A ribbon, and nobody in it | Film 3 ("I kept your seat"), film 4 (the oven), and the card that now says OURS |
| Marlo's logbook | "Weather, poor. Keeper, trying." | Your chart for Linwood borrows it. Film 5: "Keeper, waiting up." |
| The small window, "in case anyone small is out there" | Lit every night | A callback: "It took the train. I've still put it down as mine." |
| Things that come off in Timmy's hand | It began with the front door's handle | Film 1 (the knocker), film 2 (the handle, in Linwood's), "Your door" |
| The candy on the doorsteps | Free, and it hurt a lot of people | "The doorsteps", and Kit's fifth scene |
| The drift of mail | Behind the door, since the opening | "The job", and the last small ad |

**The legends.** The lantern nobody lights is lit in film 5. The miner, the gondola, the crown and the mushroom are each one line of Linwood's by day. The echo's third voice, the Red Line's printed stop and the fair's folded poster are in "Things to read". The folded coat on the Red Line is in Nell's fifth scene. The kept seat is film 3.

**The running jokes.** The germ with the résumé is hired ("The job"). The locked box is given its password, and won't say. The papillae have moved on to Wednesday. The fairy's break is over ("Under the pillow"). Pip has decided. Quill was wrong, and is delighted. Lost property has one top hat left. The handle stays loose.

**What it's about** is never said out loud: asking for help, making a mistake and going on being good at your job, and opening your mail.

**New lore, made up for this script:** Dot wrote Maggie's envelope, and thought she'd got the number wrong. Linwood is the caller on Quill's show who never speaks. Juno learned the tune under the practice's window as a girl. Nell knits Marlo's scarves, and neither of them knows until the fourth scene. Gus has a brother an hour east. Amara has found the picture with the M. Linwood and Sweet once had a very small fair of their own, with both their names on the poster (that's the older poster under the big one, already in the game), and Sweet's big one came after.

## Friendship: 14 people, five scenes each

**How they open.** The first two by day, on different days. The third is the one they'd rather not talk about, and it comes the morning after a certain sort of night (or a week later, so nobody has to lose on purpose). The fourth is a week after that. **The fifth waits until after the finale.** There's one a day at most, whoever it is, and they're all in the almanac to read again.
**Seven of them only make sense before the finale:** Gus's and Quill's third and fourth, and Dot's, Rosa's and Amara's fourth. Once Act 3 begins they come ahead of any other scene. If the finale still gets there first, they go straight into the almanac, to be read there. Pip's third is placed by hand, on the day before.
"You've been in twice" means that they've been in at the practice on two days when you were there.

### Marlo

*Fourteen years of “Visitors, none.”*

**1. Visitors.** His first night is behind him, and he’s been in twice since.

- **Marlo:** Would you hold the logbook? My lace is undone.
- *It’s open at today. There’s a line at the bottom for visitors. It says “none.” So does every page before it.*
- **You:** Is it a long way up?
- **Marlo:** A hundred and four, inside. Nobody’s ever asked me for the second number.
- *Timmy asks what time’s good. Marlo has to look it up.*

**2. One.** After his second night, on another day.

- **Marlo:** You came all the way up! I heard you stop at sixty.
- **You:** I was admiring the view.
- **Marlo:** There isn’t a window at sixty.
- *He writes it in the book and turns it around to show. “Visitors, one.” He’s gone over the “one” twice.*

**3. Twice past.** After his third night, on the morning after any night you lose, or a week later.

- **Marlo:** I walked past your door this morning. Twice. It was seven yesterday.
- **You:** You wrote it down. Come in and sit.
- **Marlo:** I thought I’d rather not be seen by a dentist.
- **You:** Did you light the lamp last night?
- **Marlo:** Every night.
- **You:** Then put the kettle on. I’ve had days like that.

**4. The scarf.** A week after that, once Nell’s second scene has played.

- **Marlo:** This scarf comes off the night train. There’s one on my railing every winter. There’s never a note.
- **You:** Somebody’s measured your neck.
- **Marlo:** I have no idea. I blink at the train when it goes by. Twice, so that it knows I’m not the timer.
- **Nell:** It’s a good scarf. I’d say. From over here.

**5. A second cup.** After the finale.

- **Marlo:** None yesterday. I haven’t ruled a column for tomorrow. I’ll see what it is when it gets here.
- **Marlo:** Funny word, “none.” I had one that I couldn’t stand, for fourteen years. Now I’ve got one I like.
- **You:** I could come at four.
- **Marlo:** Four’s taken. So’s six. I’ve had to buy a cup.

### Dot

*She addressed the envelope.*

**1. Research.** Her first night is behind her, and she’s been in twice since.

- **Dot:** Eat that. It isn’t a present. It’s research.
- **You:** It’s very good.
- **Dot:** I know it’s good. I like to watch somebody have the first one.
- **Dot:** My mother did that. She’d stand there with her arms folded till you’d swallowed.

**2. The spoon.** After her second night, on another day.

- **Dot:** Pip’s put my spoon back down where I can reach it. After all that.
- **Dot:** Pip says I look sad when I stretch.
- **You:** You look like somebody who wants a spoon.
- **Dot:** I look like my mother. It’s the same face and it’s the same apron. Eat your crust.

**3. Ten to five.** The morning after a night that ends past midnight, or a week later.

- *It’s ten to five in the morning, and there’s one window lit on the harbor road.*
- **Dot:** You as well? Come in. Watch the flour. That’s the floor.
- **Dot:** I like it now. Nobody wants anything yet. It’s only me and the dough, getting on with it.
- **You:** I couldn’t sleep.
- **Dot:** Then knead that. No. Like you’re sorry, but it wasn’t your fault.

**4. The envelope.** A week after her third night, once Quill’s second is won.

- **Dot:** My mother wrote to somebody, once. It took her all day. So I did the envelope.
- **Dot:** Nobody wrote back. She asks after the place, now and then. She’s never once said why.
- **Dot:** I’ve always thought that was my fault. I put the wrong house number on it.
- *At the front desk, Rosa has stopped writing.*

**5. The right number.** After the finale.

- **Dot:** He showed me the front of it. It’s the right number. It was ALWAYS the right number.
- **You:** He watched it go in. He never knew that it was hers.
- **Dot:** She’s told me about the tooth. I knew she wouldn’t have a sore one in the house. I never knew why.
- **Dot:** It’s ninety steps. I could have gone and asked. I’ve told everybody else in this town what to do.
- **Dot:** Right. He’s having seconds. So are you.

### Captain Juno

*“I always waited in the boat.”*

**1. Just passing.** Her first night is behind her, and she’s been in twice since.

- **Captain Juno:** I’m not stopping. Is anybody using that chair?
- *She’s asleep before she’s all the way down. Rosa takes the phone off the hook. Timmy oils the door.*
- **Captain Juno:** I was resting my eyes.
- **You:** For two hours. They looked very rested.

**2. Gulls.** After her second night, on another day.

- **Captain Juno:** There are nineteen gulls, and I’ve named every one after somebody who said I’d never run a ferry.
- **You:** That one’s got somebody’s sandwich.
- **Captain Juno:** That’s my father. He’s the one that keeps coming back.
- **Captain Juno:** He never said he’d been wrong. He came and painted the railings every spring, and he never mentioned it.

**3. Four times a day.** After her third night, on the morning after you meet the Old Lodger again, or a week later.

- **Captain Juno:** They’d shake, some of them, the whole way across. I’d say, “You’ll be fine.” Then I’d stay in the boat.
- **You:** Most of them were fine.
- **Captain Juno:** Four times a day. I could have gone in with one of them.
- **Captain Juno:** There’s a man coming to you at three, and he’s scared stiff. I’ll walk him up.

**4. A long story.** A week after that.

- *He’s in the chair, holding on to it. Captain Juno’s on a stool beside him, with her hat on.*
- **Captain Juno:** So there I was, aground, on a Tuesday. Now. You’ll need to know about the gulls.
- *It’s a very long story. He’s so busy waiting for the end of it that he misses the end of his filling.*
- **Captain Juno:** And then everybody clapped. There you are. You’re done.

**5. What evenings sound like.** After the finale, in the evening.

- *Somebody across the street is humming, with the window open.*
- **Captain Juno:** That’s mine. That’s my tune.
- **Captain Juno:** No, it isn’t. When I was a girl I’d tie my dinghy up under this window. There was always somebody in here, closing the shutters, humming that.
- **Captain Juno:** I thought it was what evenings sounded like.
- **Captain Juno:** Shut that window. No. Leave it.

### Gus

*His brother, who is an hour late.*

**1. Happy New Year.** His first night is behind him, and he’s been in twice since.

- **Gus:** My brother does clocks as well. He’s over the far side of the hills. We don’t speak.
- **You:** What happened?
- **Gus:** I called him up at midnight, for New Year. He said that I was an hour late.
- **Gus:** I said I was NOT. That was twenty-two years ago.

**2. Pickles.** After his second night, on another day.

- **Gus:** Have a pickle. It’s what I do when something beats me.
- *There are a great many jars.*
- **You:** Does it help?
- **Gus:** No. But by the time you’ve got the lid off, you’re ready to try again.

**3. The one he winds first.** After his third night, on the morning after you meet Bruxa again, or a week later.

- **Gus:** I woke up at four, and it was quiet. I didn’t care for it. I went around and wound everything I’ve got.
- **Gus:** I do the one nobody came back for, first. Then the rest.
- **You:** You could let that one sleep in.
- **Gus:** It’s been waiting the longest.

**4. What to put on the card.** A week after that.

- **Gus:** I’ve mended my brother’s old carriage clock. I’ve wrapped it four times. What do you put on the card?
- *Timmy can’t think of anything either. Gus looks along the shelf.*
- **Gus:** That’s a good one, on that label. I’ll borrow that.
- *He writes it out. “Runs slow. Good company, though.” He reads it over. Then he signs it.*

**5. An hour out.** After the finale.

- **Gus:** It came back! He’s SET it! It’s a whole hour out!
- *Timmy looks at the postmark. Then he looks at the map on the wall, and the line that runs down the hills.*
- **You:** Gus. It’s an hour later, where he lives.
- **Gus:** …We were both right.
- **Gus:** What time is it there? No. Don’t tell me. I’m going to call and ask.

### Fern

*How to knock.*

**1. Hold this.** Her first night is behind her, and she’s been in twice since.

- **Fern:** Hold this. Both hands. Don’t talk to it.
- *It’s a pot of earth. Timmy holds it for twenty minutes.*
- **You:** What is it?
- **Fern:** No idea. Most people ask that right away. You held it very well.

**2. A list.** After her second night, on another day.

- **Fern:** Dot’s asked me to supper again. I’ve written down some things to say.
- *BREAD, says the list. WEATHER. HOW IS PIP. LEAVE.*
- **You:** That’s a good list.
- **Fern:** I practiced on the orchid. I never once got as far as “leave.”

**3. The stove.** After her third night, on a night that ends past midnight, or a week later.

- *It’s after midnight. Fern’s at the practice door, in slippers.*
- **Fern:** The stove’s out in the glasshouse. I can light it, or I can hold the door. I can’t do both.
- **Fern:** I’ve been standing here for ten minutes. I don’t knock.
- *Timmy holds the door. It’s nearly three before it’s warm in there. Nobody says very much. It’s nice.*

**4. The stubborn one.** A week after that, once Pip’s been in.

- **Fern:** This is off the stubborn one. It’s never flowered. I thought that it wanted quiet, so I gave it years of quiet.
- **You:** That’s a lot of quiet.
- **Fern:** Pip sang at it.
- *There are four buds on it. One of them’s showing off.*

**5. Across the street.** After the finale.

- **Fern:** He waved back. With both hands. I dropped a tray.
- **Fern:** So I went over. I took the list.
- **You:** How far did you get?
- **Fern:** Bread, and weather. Then it was dark.
- **Fern:** There’s a moss in his gutter that I’ve only ever seen in books. He’s had it all this time, and nobody to tell him.

### Professor Quill

*The caller who says nothing.*

**1. Dead air.** His first night is behind him, and he’s been in twice since.

- *Timmy is on the radio, at three in the morning, between two spoons and a bat.*
- **Quill:** A listener asks: which is the loneliest tooth?
- **You:** The one right at the back. You have to go looking for it.
- **Quill:** …We’ll have some dripping.

**2. The last page.** After his second night, on another day.

- **Quill:** My mother always read me the last page first, so that I’d sleep. “They’re all right,” she’d say. “Shall I tell you how?”
- **You:** That’s a good way to do it.
- **Quill:** Then there was one she didn’t tell me the end of.
- **Quill:** The dog’s fine, by the way. In that book by your chair.

**3. The caller.** After his third night, on the morning after any night you win, or a week later.

- **Quill:** Somebody calls me, most nights. They never say anything. I can hear a chair.
- **You:** I’d have hung up.
- **Quill:** I read to them. It seemed rude not to.
- **Quill:** When I get to the last chapter, they hang up. Every time.

**4. A rubber band.** A week after that.

- **Quill:** I tried something. I read to my caller, and I stopped before the end, and I said, “Tomorrow.”
- **You:** That’s a dirty trick.
- **Quill:** They called at three on the dot. I could hear the chair being pulled up.
- **Quill:** I don’t know how it ends either. I’ve put a rubber band around the last page. It’s AGONY.

**5. How it ends.** After the finale.

- **Quill:** It was HIM! Across the street, with the telephone on his knee!
- **Quill:** I told the whole harbor that he’d never come back. He was listening.
- **You:** Was he angry?
- **Quill:** He asked if we could finish the book.
- **Quill:** So we took off the rubber band, and we read it together. No. I’m not telling you.

### Nell

*Everybody’s stop but her own.*

**1. Kettle.** Her first night is behind her, and she’s been in twice since.

- **Nell:** Two hundred times across the country, and I couldn’t tell you what anybody’s kitchen looks like.
- **You:** Ours has a kettle.
- *She stays for the whole of it. She looks at it the way that other people look at mountains.*
- **Nell:** It clicks! At the end! Did you know that it does that?

**2. Knitting.** After her second night, on another day.

- **Nell:** I knit, between the coast and the tunnel. There’s a light on the rocks that blinks at us as we go by.
- **Nell:** Nobody has to do that. So once a year I throw something off, all wrapped up. I aim for the railing.
- **You:** Have you ever asked Marlo about it?
- **Nell:** About what? It’s on a TIMER.

**3. End of the line.** After her third night, on the morning after you meet The Storm again, or a week later.

- **Nell:** There’s always one who’s still on at the end of the line. I used to tell them, “Last stop.”
- **Nell:** Now I say, “Is there somebody meeting you?”
- **You:** And if there isn’t?
- **Nell:** Then I’m in no hurry. That train can’t go anywhere without me.

**4. A day off.** A week after that.

- **Nell:** I’ve got a day off. I’ve never had one. What do people do?
- **You:** They sit down somewhere that isn’t moving.
- *She tries it. She leans into the corners.*
- **Nell:** There’s a lighthouse I’ve been meaning to see. Is it a lot of steps?
- *Marlo has already got his coat on.*

**5. All the way around.** After the finale.

- **Nell:** I had two on the last train. One had a tie on, and the other one was in his top pocket. They sat in the one marked KEPT.
- **Nell:** I’ve dusted around a little coat on that seat for years. It still fits its owner. They were asleep before the tunnel.
- **You:** Did you wake them up for their stop?
- **Nell:** I did not. They went all the way around. Nobody minded.

### Pip

*Dentist or shark.*

**1. Bitey.** Pip’s first night is won, and Pip’s been in twice since.

- **Pip:** This is Bitey. He’s got a toothache in all of them.
- *Bitey is a shark. He’s made out of a sock.*
- **You:** How often does he brush?
- **Pip:** He’s a SOCK.
- **You:** I’d like to see him every six months.

**2. Hmmm.** After Pip’s second night, on another day.

- **Pip:** I’ve written down what dentists do. One, light on. Two, “hmmm.” Three, the chair goes up.
- **You:** What’s the second one for?
- **Pip:** That’s so they know you’re thinking about them.
- *Timmy asks if he can write that down.*

**3. If your lamp goes out.** The day everybody looks across the street, before you go down. It’s the one scene that can’t be missed, because film 3 leans on it.

- **Pip:** What do you do if your lamp goes out? I’m asking for Bitey. He’s my sock shark.
- **You:** I stand still for a minute. Then I listen.
- **Pip:** What for?
- **You:** Somebody. There’s nearly always somebody.
- **Pip:** Bitey says okay.

**4. The wrong noise.** A week after that.

- **Pip:** There’s a girl at school who’s scared to come. She asked what it’s like, and I did the noise.
- **Pip:** It was the wrong thing to do. It’s a really good noise.
- **You:** What would you want to know, if you were her?
- **Pip:** That they ask you first.
- *She comes on Thursday. Pip holds her coat, and tells her everything just before it happens.*

**5. Applications are closed.** After the finale.

- **Pip:** I’ve decided. Dentist.
- **You:** What about shark?
- **Pip:** Weekends.
- **Pip:** Sharks don’t sit still. You can’t look inside if they won’t sit still.
- *Bitey lives in the waiting room now, for whoever doesn’t want to go first.*

### Rosa

*The book that never closed.*

**1. The date.** She’s been full time for a few days.

- **Rosa:** That’s the old book. You can look.
- *Every day has its date at the top, in pencil, for eleven years. There’s nothing under any of them.*
- **You:** You kept it going.
- **Rosa:** Somebody had to know what day it was.

**2. It was only locked.** After ten patients.

- **Rosa:** I did the harbor’s typing, to pay the rent. I did it on that front step, when it was fine.
- **Rosa:** They said, “Come in, and have a desk.” I told them that I had a desk.
- **You:** It was locked up.
- **Rosa:** It was only locked.

**3. The wrong line.** The morning after a night you lose, or a week later.

- **Rosa:** My first week, I sent a man home. I’d read the wrong line. His face was out to here.
- **You:** What did you do?
- **Rosa:** I ran. In those shoes! I caught him on the dock, and I said, “That was me. Come back.”
- **Rosa:** And he did. I’ve read everything twice since. I expect you’ve noticed.

**4. Serves two.** A week after that, once Gus’s second night is won.

- *She’s written out the soup for Timmy, in pencil. Carrots. Barley. A bay leaf. Don’t rush it.*
- **You:** It says, “Serves two.”
- **Rosa:** Does it?
- *She takes it back and has a look, as if it might have changed.*
- **Rosa:** So it does. Stir that, love.

**5. In pen.** After the finale.

- *There’s a pen on the desk, still in its box. Somebody gave it to her the year she started.*
- **Rosa:** I’ve never liked to. You can’t erase it.
- *She writes, “Dr. A. Linwood. Every three months.” She blows on it.*
- **Rosa:** There. Now he’ll have to.

### Theo

*What he leaves for the P.S.*

**1. Dear Mom.** A few days after he’s hired.

- **Theo:** I write to my mother on Fridays. “Dear Mom. The plants are well. The teeth are well.”
- **You:** That’s a short letter.
- **Theo:** She worries. I put the rest in the P.S.
- *The P.S. is four pages long.*

**2. Tomatoes.** After ten patients.

- **Theo:** She hadn’t been in for nine years. She kept on saying sorry. So we did tomatoes.
- **You:** Tomatoes?
- **Theo:** She grows them. I asked her how. By the time she’d finished, so had I.
- **Theo:** She’s made another appointment. She asked what I’d like, plum or cherry.

**3. The big coat.** The morning after any night you win, or a week later.

- **Theo:** That man in the big coat. I left some tartar under there. It was sore, so I stopped.
- **Theo:** It’s worse now. And he’d thanked me, and everything.
- **You:** Call him up. Tell him what you just told me.
- *He’s on the telephone for a good while. Then he comes back, and starts to lay out a tray.*

**4. Theo’s eyebrows.** A week after that.

- *There’s a woman in the waiting room with Theo’s eyebrows. She’s brought a plant, in case there weren’t any.*
- **Theo:** Mom, this is everybody.
- *He does her teeth himself. They talk about compost from start to finish.*
- **Theo:** She FLOSSES! She never told me!

**5. Not in the P.S.** After the finale.

- **Theo:** He asked me to show him how to floss. Dr. LINWOOD did.
- **You:** What did you say?
- **Theo:** I said, “Sir, you taught half of this town.” He said, “Then you’ll know if I’ve gone wrong.”
- **Theo:** I’ve put it in the letter. Not in the P.S. At the top.

### Ines

*First to be thanked.*

**1. Round things.** A few days after Ines is hired.

- **Ines:** Who put the mirrors in with the spoons?
- *Nobody says anything. Timmy has gone very still.*
- **Ines:** They’re both round. I can see how a person would get there.
- **Ines:** I’ve made you a drawer that’s only round things. Don’t tell the other drawers.

**2. Four minutes.** After ten patients.

- **Ines:** At the last place, I’d hand it over before they asked. Six years. They never looked around.
- **Ines:** You say thank you every single time. I worked it out. It costs us four minutes a day.
- **You:** I could stop.
- **Ines:** Don’t you dare.

**3. Eleven things.** The morning after a night you lose, or a week later.

- *There’s a noise like a very small band falling downstairs. Ines has dropped the tray.*
- **Ines:** Eleven things. I’ve never dropped ONE.
- *It’s very quiet. Timmy looks at the cup he’s holding. He thinks about it. Then he lets go.*
- **Ines:** That was my good cup.
- *It all has to be cleaned again. It takes half an hour. Somebody’s laughing, and it’s Ines.*

**4. What comes next.** A week after that, once Pip’s been in.

- *Pip’s standing on a box, holding the mirror, breathing through the mouth.*
- **Ines:** Don’t watch the tooth. Watch the hands. They’ll tell you what comes next.
- **Pip:** What comes next?
- **Ines:** He’s going to scratch his nose.
- *Timmy stops.*

**5. Already there.** After the finale.

- *On Sunday, Dr. Linwood put out his hand for the mirror, without looking. He did that for forty years.*
- *It was already in it.*
- **Dr. Linwood:** Good heavens. Thank you.
- **Ines:** He said it before I’d let go. I’ll have to get faster.

### Wes

*The shelf of ones that didn’t work.*

**1. The shelf.** A few days after Wes is hired.

- **Wes:** Those are the ones that didn’t work.
- *It’s a long shelf.*
- **You:** You could throw them out.
- **Wes:** They taught me.
- **Wes:** That one on the end was horrible. I learned a lot.

**2. Next door.** After ten patients.

- **Wes:** Found the mistake in this one?
- *Timmy turns the crown over for quite some time. It’s perfect.*
- **Wes:** There’s a dent. Left side. The tooth next door’s got one just like it.
- **Wes:** The crown’s new. I thought they’d want something to talk about.

**3. It came back.** The morning after a night you lose, or a week later.

- **Wes:** That big molar came back. It’s cracked right across.
- **You:** I didn’t leave you enough room. It was too thin. That one was me.
- **Wes:** I saw it was thin. I didn’t say.
- **You:** Say, next time.
- *They look at it together. Then Wes puts it up on the shelf, in the middle.*

**4. Good company.** A week after that, once Gus has been in.

- *Gus is at Wes’s bench again. They’ve been there for an hour.*
- **Gus:** Nice day.
- **Wes:** Is it?
- **Gus:** Couldn’t say.
- *They go on filing.*
- **Wes:** Best friend I’ve got.

**5. A tooth with a door.** After the finale.

- **Wes:** Dr. Linwood brought me this. It’s been up in his attic.
- *It’s a molar, in old plaster, as big as a teapot. It has a chimney, and a door at the right height for a germ.*
- **Wes:** He never finished it. He’d only done the stairs.
- **Wes:** I did the rest last night. I put a small mistake in.
- *Sweet moved in on Thursday. It says that the mistake’s the best part.*

### Amara

*“Look again.”*

**1. A reason.** A few days after Amara is hired.

- **Amara:** I’m testing the machine on lunch. That one’s Dot’s seeded loaf.
- *It looks like a night with a great many stars in it.*
- **You:** Will you do me?
- **Amara:** Not without a reason. That’s most of the job. Knowing when there’s a reason.

**2. The shape on the wall.** After ten patients.

- **Amara:** When I was small there was a shape on my bedroom wall. I was scared of it for a year.
- **You:** What was it?
- **Amara:** My coat.
- **Amara:** I got up and looked. I’ve been getting up and looking ever since.

**3. The good ones.** The morning after a night that ends past midnight, or a week later.

- *Amara has the whole week’s pictures up on the light box. They’re only the ones with nothing wrong.*
- **Amara:** Nobody ever asks to see these. That one’s Marlo. There’s a gull in it. I’ve stopped asking.
- **Amara:** My dad had a picture taken, once. He waited two weeks for somebody to call. It was fine. Nobody thought to say.
- **You:** Have you got everybody’s number?
- *They call all of them. It takes until lunch. Marlo says thank you very much, and asks if they’d like the gull back.*

**4. Only an M.** A week after that, once Nell’s first night is won.

- **Amara:** These were in with the old crates. They’re from eleven years ago. There’s no name. Only an M.
- **You:** I can’t see anything wrong with this one.
- **Amara:** No. It’s too soon. A lot of bone has to go before a picture shows it. Now look at this. It’s three weeks later, from the hospital.
- *It’s easy to see on that one.*
- **Amara:** Somebody’s written on the back of the first. “Look again.” They pressed so hard that it’s gone through.

**5. The new machine.** After the finale.

- **Amara:** I showed him the first one, with the M. I said that I’d have missed it, too.
- **You:** What did he say?
- **Amara:** Nothing, for a while. Then he asked how the new machine works.
- **Amara:** He put his hand in it. I said, “Have you got a reason?”
- *There’s a new picture on Amara’s wall. It’s a matchbox. There’s a very small pair of pajamas in it.*

### Kit

*The shelf marked NOT YET.*

**1. Not yet.** A few days after Kit is hired.

- *Every bottle in the pharmacy faces front. One shelf’s empty. Its label says NOT YET.*
- **You:** What’s it for?
- **Kit:** I don’t know. That’s why I had to label it.
- **Kit:** It makes me nervous. I dust it first.

**2. Read it back.** After ten patients.

- **Kit:** Would you read that back to me? Out loud?
- **You:** “Amoxicillin. Five hundred. Three times a day.” I did check it.
- **Kit:** So had I, once. I was tired. There were two bottles with nearly the same name.
- **Kit:** Somebody said, “Read it back to me, Kit.” So nothing happened. I think about that nothing all the time.

**3. This way up.** The morning after a night that ends past midnight, or a week later.

- *There’s a label on Timmy’s bag. THIS WAY UP. There’s another one on his scarf. There’s one on him.*
- **Kit:** You were asleep on the desk. It had been a long night. I had the label maker with me.
- **You:** What does mine say?
- *HANDLE WITH CARE.*

**4. The third shelf.** A week after that.

- *On the third shelf, one bottle’s facing the wrong way.*
- **Kit:** I’m leaving it. I want to see what happens.
- *They both watch it. Mason comes in, and watches it, too.*
- **Kit:** Nothing’s happened! I’m going to have lunch. SITTING DOWN.

**5. Yet.** After the finale, once Sweet has been round the doorsteps.

- *There’s something on the empty shelf. It’s a very big jar of striped candy.*
- **Kit:** Sweet didn’t want it thrown away. It made every one of those by hand. I said I had a place for it.
- **You:** What does the label say?
- *Kit turns the jar to face front. SUNDAYS. ONE EACH, WITH DINNER. THEN BRUSH.*
- **Kit:** I kept the old label. You never know.

## What people bring up later: 39 more

Written the way `data/callbacks.js` is. `old:` is more than a week ago. Five facts are new, noted when each film has been seen: `home1` Across the street, `home2` The mail, `home3` The way home, `home4` Ten past four, and `home5` Every window. Letters and the radio are printed in the Molar.

| Who | What has to be true | The words |
|---|---|---|
| Wes | `old:beat:bruxa` | I think about the one who grinds. I’ve made her a small guard. I don’t know where you’d send it. |
| Wes | `old:did:polisher:polish` | You helped shine that big crown, didn’t you? I’d have liked to see the seam. I bet there’s no seam. |
| Wes | `old:kit:hygienist` | They tell me you went down in the other hat once, and nobody knew you until you dropped something. |
| Amara | `old:quill1` | I’ve kept that picture with the ghost in it. The headphones came out beautifully. |
| Amara | `old:beat:nerve` | That eel of yours glowed, didn’t it? I’d give a lot for one picture. From a long way back. |
| Amara | `old:late` | You were down there past midnight, once. I left my lamp on, at home. I don’t know why. You couldn’t see it. |
| Theo | `old:beat:shaggy` | That big fellow you gave the bath to. What did you use? I’d have used the oat soap. |
| Theo | `room:terrarium old:pal:candida` | Candida’s left half a coat on my watering can. I’ve hung it up. It’ll be wanted. |
| Ines | `old:late` | They say you came up past midnight once, and put everything back in the right drawer. I’ve told people. |
| Ines | `old:did:rider:rest` | The fairy says you sat down for a whole ride. Good. I’d started to think you didn’t know how. |
| Kit | `old:nell2` | One pill, in three hats. I tell that story to every new bottle. |
| Kit | `room:terrarium old:pal:mixup` | Mix-up reads me the labels, out loud, slowly. I’ve never felt so understood. |
| Marlo | `told1 old:late` | I looked back. The first night you were ever down there past midnight, I wrote, “Not the only one up.” |
| Marlo | `told3 old:beat:storm` | Nell says you stopped a runaway. I’ve got a page for things that stopped. It’s mostly wind. |
| Dot | `old:did:fairy:rest` | That small woman with the wings still comes in. Sits down now, without being told. That was you. |
| Dot | `old:dot3 old:pip3` | One filling and one steel cap in this family, and I’ve cried at both. Don’t write that down. |
| Captain Juno | `old:did:swan:drawer` | There’s a swan following my ferry. It’s got pedals. It says that you’d vouch for it. |
| Captain Juno | `old:won:winter !winter` | I remember your light, that first night of snow. I steered by it. I never said. |
| Gus | `old:beat:gauge` | I keep thinking about that gauge of yours, that needed sitting down. I’ve got a kettle like that. |
| Fern | `gave:plant` | That plant somebody left you has put out a leaf. It did it on the side that faces your desk. |
| Fern | `old:did:barber:polish` | That haircut you helped with is still going on. They’ve reached the other ear. |
| Quill | `old:late` | You were up past midnight, one night, and so was I. We should have a badge. |
| Nell | `old:did:inspector:rest` | My inspector still talks about you. He says you were on the list. He’s never told anybody that. |
| Pip | `old:did:yeti:rest` | I sent the yeti some string for his mitten. He sent it back, with a mitten on it. It’s HUGE. |
| A germ, as a fight begins | `old:did:jigsaw:tip` | That skeleton you helped with got up and went for a walk. The mole’s so proud. He’s one short again. |
| A letter | `old:did:troll:rest` | I have written a tenth verse. It is about you. It is long, and you are very brave in it. There is no toll for this. Yours, under the bridge. |
| A letter | `old:beat:cavity` | I used to be a big hole. Now I am full. People say that they feel full, and I say, no, you don’t know. Yours, solidly. |
| A letter | `old:beat:bruxa` | They tell me that somebody sat with me all night. I was asleep, so I missed it. I wanted to say I’m sorry I missed it. Yours, B. |
| Quill’s radio show | `old:quill3 !home4` | I said some time ago how a certain story ends. A listener has written to say, “Does it?” That’s the whole letter. I’ve read it nine times. |
| Quill’s radio show | `home4` | A correction. I told you all that he never comes back. He came back. I have never enjoyed being wrong before. I may take it up. |
| Quill’s radio show | `old:home4` | Tonight we have a guest. He’s been listening for eleven years. I asked him for a few words, and he hummed. So that’s what that was. |
| A letter | `home5` | Dear Doctor, I see there’s a T. in the band now. It always looked unfinished to me. I’m only across the street, if you should want anybody. Yours, A.L. |
| A letter | `old:home4` | dear timmy. i am writing a letter. it is all in one place this time. he helped with the stamp. come and see me. i’m downstairs. yours, S. |
| Marlo | `told3 home4` | Somebody small did come in by the rocks, in the end. It took the train. I’ve still put it down as mine. |
| Dot | `home4` | My mother’s singing. At the oven. I’d forgotten that she did. I burned a whole tray, listening. |
| Gus | `home4` | I tried a spoon, a magnet, a hymn, a fork and a feather. It needed a finger. I’ve had it put on my sign. |
| Gus | `home3` | That mantel clock of mine chimed five last night. It’s only ever managed four. I let it finish. |
| A germ, as a fight begins | `home4` | You’re the one who went across the street! We can’t do streets. We’ve all been talking about it. |
| Rosa | `old:home4` | He’s stopped washing the bowl. He leaves it on the table, like everybody else. I had to sit down. |

## Past Depth 6: eight pictures with no words

LORE.md promises these, and they aren't built. One a region, on a quiet stop, the first time you go past Depth 6 there. They're gone when you look again.

| Region | The picture |
|---|---|
| Gumwood | Dr. Linwood, young, holding a very large umbrella over a very small germ. All of him is getting wet, and none of it is. |
| Enamel Heights | Two sets of tracks up a white hill, one tiny. At the top, one set of tracks down, and a long line where somebody was towed. |
| The Canals | Two of them in the gondola, asleep. The gondola is going round and round. |
| Bridgeworks | Tea with the Elastic. It’s ten to four on the wall. There are three cups, and one of them’s a thimble. |
| Papilla Meadows | He is conducting, with a toothbrush. The tall mushroom has its eyes shut. Sweet is standing on a stone, about to do the high note. |
| Echo Caverns | Sweet is holding the lamp up with both arms, shaking, so that he can write. He’s writing as slowly as he can. He’s smiling. |
| The Red Line | A window seat with somebody small asleep against the glass, and his coat over it. He’s gone past his stop. He isn’t getting up. |
| The Night Fair | A very small tent, one string of bulbs, and a bench. There are two names on the poster. The show’s about to start. He’s older. He’s looking at Sweet, and not at the stage. |

## Building it: five briefs

A proposal, split the way DP-11 to DP-17 were. Each is about a session, and says what it needs from the one before.

**What it's waiting for** (2026-12-30). When the next part isn't due yet, the game says so: on the button down before the last night ("Play a night, and see who comes by", "The mail comes after tonight") and in small print on the notice board after film 3 ("More story tomorrow", "More story in 3 days", "More story on Sunday",
"More story next season"). `next()` in `rules/finale.js`; it says nothing when something is due now, or when there's no more.

| Brief | What's in it | Needs |
|---|---|---|
| **DP-18a Across the street** | Linwood (eight faces, and small in the attic), Maggie, his front step, the attic and the bakery; the lines of the day before; films 1 and 2; the two talks. The finale's own script and sheet, loaded like a region's | The script (settled) |
| **DP-18b The last night** | The Dust, the eight small dusty places (the regions' own art, swapped to gray), who helps and what it does, the camp, film 3, how many questions it takes. ▲ Sam plays it | DP-18a |
| **DP-18c Every window** | Films 4 and 5, the ten talks, the old lines retired (below), Linwood and Sweet by day, the lamp in a window whenever Timmy's down, the clock running, everything in "Things to read", the paper, the 39 callbacks, and the eight wordless pictures | DP-18b |
| **DP-18d Its songs and sounds** | The five notes on one piano; the hum; the clock's first tick; the lighthouse; the street's song (the title's, given back whole) and one for the last night | DP-18c, and the audio repo |
| **DP-18e Friends** | How the scenes open and where they're kept, all 70, and the almanac's pages for people and letters. The first four of each don't need the finale, so this can go first, or alongside | The script (settled) |

**What the builder needs to know**

- **Tests to change, on purpose.** `game-story.test.js` lets nobody say "Linwood". Let a line say it once it needs `home1` or later. Hold "Floss", said of the cat, to exactly one line. Give `HOW` the five new facts. "Dr. Linwood" and "Sweet" are new people in `data/town.js`.
- **The save is nearly full:** 30,179 of the 31,109 bytes the test allows. Friendship is one number a person, 0 to 5, and not a key a scene. The films are five short keys, and each one's day comes free, as the other stories' does.
- **Lines already in the game that the ending makes untrue.** Each needs a "not after": `!home4` for the clock, `!home2` for the letter (done, DP-18a), `!home3` for Sweet and the initials, `!home5` for the lantern. Otherwise Gus is back up the ladder with a spoon the next morning.
  - *The clock.* In `talk.js`: Gus's "Every clock but yours", "Ten past four. Again.", the spoon, and the mantel clock that stops at four notes; Marlo's "one clock that's stopped"; Rosa's "I've got used to ten past four"; Quill and Gus on the fork. In the Molar: "CLOCKS mended. All but one", and the town clock and the dental clock that disagree.
  - *The letter.* In `callbacks.js`: Dot's "No old post turned up, I suppose?" and Rosa's "I will let her know."
  - *Sweet and the initials.* Marlo's "Nobody small has come in by the rocks yet"; Quill's "Theory fourteen" and "I'd like to be wrong about it"; Nell's "I still stop there, every night"; the Molar's "STILL KEPT" serial; the kept seats at the fair and on the Red Line.
  - *The rest.* The Gumwood lantern's "Out of oil" and "Broken". Marlo's "Two a day", once his fifth scene has said "None yesterday".
  - *One plain mistake:* the Molar twice says that the lighthouse has 211 steps. That's the walk from the lighthouse to your door. Inside, it's 104.
- **Lines here that wait for a scene:** the shark ad for Pip's fifth, the mail ad for "The job", "Candy leaves doorsteps" for "The doorsteps", "Lamp in window" and the list at the bakery for "Lamps". The fairy's ad waits for "Under the pillow". Dr. Linwood's five about old legends come out a week or more apart.
- **Everything opens act by act** since DP-18a (BUG-216), and in Act 3 the Red Line comes before the Night Fair, so nobody sees Sweet unmasked before somebody has asked who S. is.
- **The film at the end of the Night Fair** lights only the wrappers you found, but its description always says all eight. Make the description match.
- **Film 5's night is Gumwood,** whichever place you'd have picked: the lantern's there.
- **British phrases in the finished game** ("rang", "post", "mind the"): the script has none now, and the older lines are on the task's list.
- **Words go in the fetched file** (`game/talk.json`), not in `pocket.js`, which has under 4 KB left.
- **Every line fits already:** films under 60 seconds, 110 words and 70 characters a line; talks and scenes two to six lines and under 45 seconds; callbacks under 110 characters, or 170 in print. A script checked them all.
- **Film 3 hangs on its silences.** Don't shorten the one after "This is when he hums."
- **For DP-20 to check:** Amoxicillin 500 mg three times a day (Kit), an early film that shows nothing and a later one that does (Amara), a crown that breaks because there wasn't room for it (Wes), and three-month visits (Linwood).
- **For DP-19b:** the trophy *Night Shift* is earned when film 5 has been seen.

Related: [BUILD.md](BUILD.md) · [LORE.md](LORE.md) · [OUTLINE.md](OUTLINE.md) · [WORLD.md](WORLD.md) · [ART_AND_SOUND.md](ART_AND_SOUND.md)
