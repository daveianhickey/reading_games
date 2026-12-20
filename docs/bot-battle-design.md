# Bot Battle – Design Document (sentence reading)

Status: first version built (`games/year1/bot-battle.js`, `games/year1/orders.js`).
Read this before changing Bot Battle or the Quest Log check in Torch Quest.

## 1. Why a sentence game

Every game so far trains single words. The learner (Year 1, age 5–6, ADHD) has very low
engagement with sentences. In the Robot Stories and the Torch Quest Quest Log he learned that
waiting for the voice, or tapping *I read it!*, gets the reward without reading. Two causes:

1. **Effort with no reward for it.** A sentence costs 5–8 decodes before anything happens, and the
   reward came whether he read it or not.
2. **Working memory.** Decoding uses up so much attention at five that by the last word the start
   is gone, so a sentence feels like effort without meaning.

So a sentence must be **cheap to decode** and **understanding it must be the only way to win**,
proven by doing something, never by an honour-system button.

## 2. Teaching approach

- **Known words with one or two new ones.** Orders use a small set of words he can already read
  (decodable CVC words plus tricky words from the school list: *the, is, little, they, are, oh,
  no, out*), so his effort goes into holding the sentence and getting the meaning.
- **Build up.** Missions add one thing at a time: a phrase-like order (*Zap the big red bot.*),
  then the verb matters, then the robot's name, then two sentences.
- **Check by doing.** He carries out the order in the scene. Every word decides something.
- **The sentence is never spoken before he acts.** It is spoken *after* a right answer, as the
  reward (the hero shouts it).
- **Limited word help.** Two 🔍 scans per order: tapping a word says it. Scans are fine but cost
  the third star, and two scans cannot read a whole order to him.

## 3. The game: Bot Battle

**Theme.** Heroic transforming robots against an army of villain robots: the Robot Crew from the
stories (Torch, Clunk, Hook, Airlift; they really switch between robot and vehicle mode, see
`stories/robots.js`) against **Darkstorm** and his **Storm Bots**. This is our own cast and art;
no names, logos or sounds from any existing toy or cartoon franchise.

**One mission (about 3 minutes):**

1. *Roll out*: the Crew drive in as vehicles. "Robot Crew, transform!" They clank into robot
   mode. Storm Bots beam in on the right: red, blue (and later green), big and little.
2. **Five battle orders.** An order card appears, e.g. *Hook, grab the little blue bot.* A power
   bar on the GO button charges while he reads (about 0.35 s a word). He taps the hero, an action
   (⚡ zap, 🦾 grab, 🦶 stomp: icons only, never the printed word, so he must read the verb) and the
   Storm Bot, then GO.
   - **Right:** the hero shouts the order, then does it: a lightning blast, a grab and throw, or
     a jump and stomp, with shake, sparks and shards. The Storm Bot falls to scrap and a fresh one
     beams in to take its place (so there are always as many to choose from).
   - **Wrong:** flat and short, never funnier than a right answer: a "Beep! Check the order." and
     one 🛡️ shield goes dark. The words he got wrong glow, and only those choices are cleared.
3. **Boss order.** Darkstorm lands in a thunder flash: *Darkstorm is here! Clunk, stomp him!*
4. **Finale.** Darkstorm is beaten, switches to jet mode and flees ("I will be back!"), the Crew
   transform into vehicles and roll out. Reward card with stars; a sticker is guaranteed for 3 stars.

Three shields per mission. Losing all three: "The Storm Bots got away!" and the mission starts
again with new orders (like hearts in Torch Quest, which he enjoys).

## 4. Missions (the ladder)

| # | Mission | He chooses | Storm Bots | Example order |
| --- | --- | --- | --- | --- |
| 1 | Scrap Yard Raid | bot | red, blue × big, little (4) | *Zap the little red bot.* |
| 2 | Rail Attack | action + bot | 4 | *Grab the big blue bot.* |
| 3 | Dark Park | action + bot | red, blue, green × big, little (6) | *Stomp the little green bot.* |
| 4 | Oil Port | hero + action + bot | 6; Torch, Clunk, Hook | *Clunk, zap the big red bot.* |
| 5 | Storm Tower | hero + action + bot | 6; *small* also means little | *Oh no! The small blue bot is bad. Hook, grab it!* |
| 6 | Final Battle | hero + action + bot | 6; Airlift joins (4 heroes) | *Look at the big green bot. Airlift, stomp it!* |

Each mission unlocks the next. Missions 1 has a boss cut-scene only; from Mission 2 the boss is a
real order (action, then hero and action).

## 5. Rules that stop guessing

- **Many possible answers.** A mission-4 order has 3 heroes × 3 actions × 6 bots = 54 answers, so
  a guess is right about 1 time in 54. Even Mission 1 has 4 targets, and five orders with three
  shields cannot be finished by guessing (the test plays a "smart guesser" that never repeats a
  wrong choice: it must finish under 5% of missions).
- **Every word decides something**, and the deciding word moves: hero names start or end a
  sentence, the colour and size are mid-sentence, the verb can be first or last.
- **Whole-order feedback.** Nothing reacts until GO, so he cannot test one choice at a time for
  free.
- **Too fast does not count.** GO is charging until he has had time to read; pressing early says
  "Read the order first!" with no penalty.
- **Bot positions are shuffled** each mission, so place never gives the answer.
- **Icons, not words, on the action buttons**, so he cannot match letters to letters.

## 6. Grown-up view

Every finished order is logged (`y1Battle.log`, last 200): number of words, first-try right or
not, which kinds of word he got wrong (robot name, action, colour, size) and where in the sentence
they were (start, middle, end), scans used and time taken. The mission screen has a
"Grown-ups: how is reading going?" panel that sums this up:

- errors mostly at the **end** of orders point to attention or holding the sentence;
- errors on **one kind of word** (e.g. colours *blue/green*) point to decoding those words;
- slow and effortful on known words over weeks is worth mentioning to school (SENCo), with the
  Year 1 phonics screening check in June as a natural time to compare notes.

## 7. Torch Quest Quest Log check

The Quest Log (Torch Quest design §13h) used to end with *I read it! ⭐* which always opened the
crate. Now:

1. *I read it!* only works once the sentence has been on screen long enough to read
   (0.35 s a word); earlier taps say "Read it first!".
2. Then a spoken question about the sentence (*Who fell into the junk?*) with three pictures
   (robots from the cast, or emoji). The picture beside the sentence is hidden for the check, and
   no answer is the same as that picture.
3. **Right first time, without *Read it to me*:** the mystery crate, as before.
   **Otherwise:** he keeps trying until he finds it (the sentence stays on screen to re-read), then
   gets 5 bolts instead of the crate, with "Read it yourself next time for a mystery crate!".

The check lives in `STORY[...].check` in `quest/story.js` (`ask`, `options`, the first option is
right). Tests check every stage has one, three different options, and an answer that is not the
sentence's own picture.

## 8. Not built yet (ideas)

- Sound-button help (tap a word to hear its sounds, not the word) once recorded phoneme clips exist.
- More order kinds: *the bot with the ball*, *on/in*, two heroes at once, *not*.
- Hold-a-sentence writing: hear an order, build it from word tiles with capital letter and full stop.
- A "make it happen" tap every 2–3 pages in Robot Stories.
