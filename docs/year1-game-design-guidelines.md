# Year 1 Phonics Games – Design Guidelines

Audience: a Year 1 learner (age 5–6) with ADHD. Every Year 1 game in `games/year1/`
must follow these guidelines. They sit alongside (not instead of) the original
word games (Bubble Pop, Memory Match, Rocket Race, Sound Spotter).

## Developmental & Psychological Foundations

- **Cognitive load & working memory.** At this age working memory holds 2–3 chunks
  at once. Segmenting a word into graphemes (e.g. ch–i–p) uses much of that
  capacity, so game controls must stay lightweight: effort goes into decoding the
  GPC (Grapheme–Phoneme Correspondence), not into navigating the game.
- **Operant conditioning & micro-feedback loops.** Short loops build intrinsically
  motivated repetition: *Action → Immediate audio-visual reaction → Micro-reward →
  Reset.* Keep each loop under 10–15 seconds to prevent frustration and hold flow.
- **Dual-coding theory (Paivio).** Pair the written grapheme with a visual and/or
  auditory prompt (e.g. `a-e` with “cake by the lake” and a cake picture). This
  strengthens retention more than text-only drills.
- **Variable ratio reinforcement.** Predictable rewards lose excitement. Keep the
  progression loop short (3–5 matches) but vary the thematic payoff (the rocket
  sometimes flies to Mars, sometimes loops-the-loop, sometimes unlocks a new part).

## Implementation Rules

| Rule | What it means in code |
| --- | --- |
| **Audio-first** | Every grapheme/word tile speaks when touched or flipped (`sayItem`). A 🔊 button always replays the current prompt. |
| **Zero-failure penalty** | No game-over, no lives, no score loss, no harsh error sounds. A wrong answer gets a gentle “boing” + wiggle and the child simply tries again. |
| **Short sessions** | Each round needs 3–5 correct interactions, then a 3–5 s reward animation and a big “Again!” button. |
| **Thinking beats guessing** | Never punish a wrong answer, but make the considered answer pay better than tapping everything: first-try answers get the biggest feedback, and guessing costs a little time. (Added after the learner found Orbit Defender could be won by tapping every option.) |
| **Errorless scaffolding** | After two misses on the same prompt, or ~9 s of inactivity, the correct answer gently glows. |
| **One goal on screen** | Minimal text, large touch targets (≥ 64 px), progress pips instead of numbers. |
| **Accessibility** | Keyboard playable, visible focus rings, `aria-label`s on game objects, `prefers-reduced-motion` respected. |
| **Practice selection** | Games read the learner’s chosen items (the “What shall we practise?” screen). If nothing suitable is chosen, they fall back to the game’s default target content and show what is being practised. |

Architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                       Game Loop Engine                      │
├──────────────────────────┬──────────────────────────────────┤
│    Educational Layer     │         Engagement Layer         │
│  - GPC Target Selection  │  - Theme Mechanics (Space/Robot) │
│  - Audio Prompt System   │  - Visual / FX Feedback          │
│  - Progress Tracking     │  - Reward Animations             │
└──────────────┬───────────┴─────────────────┬────────────────┘
               └──────────────┬──────────────┘
                              ▼
                  10–15 s Micro-Feedback Loop
```

In this repo: the educational layer is `phonics/curriculum.js` (content) and
`phonics/practice.js` (selection, target pools, progress). The engagement layer is
`phonics/engine.js` (shell, speech, sound effects, hints, rewards, sticker
collection) plus each game’s own theme code.

## The Games

### Game 1 – “Iron Rig: Power-Up!” (Transformers / Gym) — removed
*Removed from the app (December 2026); the spec is kept for reference.*
- **Loop:** match grapheme cards to power up a robot before it lifts a barbell.
- **Content (default):** Phase 2/3 GPC review (ck, qu, ch, th, ng, nk, …).
- **Mechanic:** memory snap with 6 face-down energy cards (3 pairs). Cards are
  previewed face-up briefly at the start to keep working-memory load low. Each
  card speaks its example word when flipped.
- **Micro-feedback:** a mechanical clink and an energy line fills on the robot.
- **Reward:** after 3 matches the robot lifts the barbell with particle trails and
  a random victory pose.

### Game 2 – “Rocket Assembly Bay” (Space / Transformer) — `games/year1/rocket-bay.js`
- **Loop:** tap (or drag) the correct pod to attach rocket parts.
- **Content (default):** Phase 5 split digraphs (a-e, e-e, i-e, o-e, u-e) and
  Harder to Read & Spell words (house, mouse, water, want, very).
- **Mechanic:** a spoken phrase or word plus a picture, with the target sound's letters
  blanked out of the written prompt (“c▢k▢ by the l▢k▢” 🎂, “h▢” 💇 for *hair*). Three
  debris pods drift in space; the child sends the spelling that fills the gaps to the
  rocket. All gaps are the same width, so a gap's size never shows how many letters go in.
  Because the letters are hidden, the child has to choose the spelling for the sound they
  hear (*air* vs *ir* vs *ar*) instead of matching letters by sight. Word rounds use a
  sentence clue with a gap (“a ___ with a red door”).
- **On a correct answer:** the letters drop into the gaps, highlighted, and the word or
  phrase is spoken again, which links the sound to its spelling.
- **Micro-feedback:** metallic lock sound; the rocket part snaps in and deploys.
- **Reward:** 4 parts → 3-2-1 countdown and blast-off to a random destination
  (Moon, Mars, loop-the-loop, asteroid blasting).

### Game 3 – “Bot Repair Snap” (Robot / Cyber) — `games/year1/bot-snap.js`
- **Loop:** snap when the chip under the scanner matches the target word.
- **Content (default):** high-frequency spelling words (the, to, no, go, put,
  into, of, pull, is, as). The learner’s own words can be chosen too.
- **Mechanic:** two screens — target word (left) and scanner (right). Chips ride
  a conveyor belt; the belt slows while a chip is in the scanner. Big green SNAP
  button (or Space).
- **Micro-feedback:** sparks, electric arc, the robot’s face lights up.
- **Reward:** 4 snaps reboot the robot: breakdance, hover-car or rocket boots.

### Game 4 – “Orbit Defender: GPC Defence” (Space / Galaxy) — `games/year1/orbit-defense.js`
- **Loop:** rotate the shield ring so the matching grapheme meets the asteroid.
- **Content (default):** Phase 5 alternative spellings (ay, ou, ie, ea, oy, ir, aw, ph, ew).
- **Mechanic:** a moon base with a 3-grapheme shield ring. An asteroid carries a
  catchphrase and picture (“a quirky shirt” 👕). Tap a grapheme (or ←/→ then
  Space) to swing it to the top; the asteroid then hits the shield. Asteroids
  never hit the base.
- **Visual support:** the letters that make the sound are underlined in yellow in the
  catchphrase (“p<u>ie</u> on my t<u>ie</u>”), matching the yellow ring on the top shield,
  so the child can match what they see. Added because matching the sound alone was confusing.
- **Micro-feedback:** the asteroid vaporises into star-dust with a punchy zap. The underlined
  letters light up and the voice says the **key word** that carries the sound (the last word
  containing it, usually the rhyme: “shirt!”, “lawn!”, “lake!”). The word is used rather than
  the bare sound because browser voices can't reliably say isolated phonemes. Recorded
  sound clips could replace it later.
- **Thinking pays (anti-guessing):**
  - *First try:* full star-dust blast, a gold pip and a “⭐ First try!” pop, plus
    “🔥 N in a row!” for streaks.
  - *Wrong shield:* the asteroid bounces back (still no penalty), but the shield
    **recharges** for about 1.5 s (ring greys out, taps ignored) before the phrase is
    replayed. Tapping every option becomes the slow way to win: in testing, a round took
    about 17 s with careful play and about 45–75 s by tapping everything.
  - *Found after a guess:* the asteroid still clears but only fizzles, and the pip is silver.
- **Reward:** 5 asteroids → laser-grid wave clear and a finale. The end card shows ⭐ per
  first-try hit. **4+ first-try hits** earns the *Super Defender* finale (every effect at
  once) and a guaranteed sticker; otherwise a random hyper-drive / fireworks / rainbow finale.

### Game 5 – “Cyber-Lift Mech Builder” (Transformer / Gym / Mech) — `games/year1/mech-builder.js`
- **Loop:** drag the word plate that completes the sentence into its gap to forge mech armour.
- **Content (default):** mixed tricky words (HRSWs + spelling words).
- **Mechanic:** the sentence is the centrepiece: a big “mould” with a picture and a
  fixed-size gap (“go ▢ school” 🏫). Three weight plates drop down below it.
  - **Dragging a plate into the sentence chooses it.** Tapping a plate only says its word,
    so he can check words by ear but has to read the sentence to choose.
  - **Each new sentence is read aloud with “blank” in the gap** (“go *blank* school”), so he
    hears it while looking at the words and can make sense of it quickly. He still has to
    read the plates to find the missing word. 🔊 repeats it. The idle hint ladder re-reads
    it first, then glows the right plate. Words with no clue sentence (e.g. typed words)
    are spoken.
  - **A wrong word is tried in the sentence** (“go house school”) for a moment, so he can
    see it doesn't fit, then boings back dimmed. No penalty.
  - Added after the learner was found to answer without reading the word or the sentence.
    It replaced the hydraulic press as the drop target.
- **Micro-feedback:** the word slams into the gap (slam, shake, sparks), the completed sentence
  is read aloud, and an armour piece rises from it and snaps onto the mech.
- **Reward:** 3 plates complete the mech (random colour scheme); it stands, roars,
  flexes and is parked in the garage gallery.

### Game 6 – “Goat Boat” ('oa' Read and Write / Water / Castle) — `games/year1/goat-boat.js`
- **Loop:** read and write 'oa' words to sail a goat in a boat across the moat to a castle.
- **Content (default):** the 11 words from the school's 'oa' Read and Write worksheet
  (goat, boat, coat, road, soap, loaf, toad, coal, goal, foam, moat, set `y1-oa-words`). The
  game accepts any chosen word containing `oa` that has a picture.
- **Mechanic:** rounds take turns between the two halves of the worksheet:
  - *Read it:* the word is shown on a sign, with `oa` underlined, and is **not** spoken. Three
    pictures appear, all of them 'oa' words, so the child has to read the first and last letters
    (goat / coat / moat) rather than just spot the `oa`.
  - *Write it:* the picture is shown and its word is spoken (tap the picture to hear it again).
    `oa` is already in its place (g▢ **oa** ▢). The child taps the missing letters in order.
    There are two decoy letters, and the next gap to fill is highlighted.
- **Read it again to check:** every finished word glows and is said aloud, as the worksheet asks.
- **Zero penalty / thinking pays:** a wrong picture says its own name (“toad”) and dims. A wrong
  letter wiggles back and is not dimmed, because it may belong in a later gap. First-try answers
  earn a gold pip, answers found after a miss earn silver, and the errorless glow comes after
  2 misses or 9 s idle.
- **Micro-feedback:** lock clunk and sparkles, then the boat sails to the next buoy.
- **Reward:** 4 words → the boat reaches the castle with a random finale (drawbridge, castle
  fireworks, a toad hops aboard, big splash). A ⭐ for each first-try word; all 4 first try
  guarantees a sticker.

### Games 7–10 – the read-and-write family — shared engine `games/year1/read-write.js`

Goat Boat was a hit, so its loop was made into a shared engine for the Autumn 2 sounds
(`docs/curriculum/year1-autumn-term-2.md`). Goat Boat itself is unchanged. Every game in the family:

- **Read it:** a word on a sign, its sound's letters coloured and underlined, **not spoken**. Three
  pictures; wrong pictures are chosen to start with the same letter first, then to share the
  sound, so neither the first letter nor the coloured sound gives the answer away.
- **Write it:** the picture is shown and spoken; the sound's letters are already in place
  (*dol·ph·in*, *k·i·t·e*), and the child taps the other letters in order (two decoys, next gap
  highlighted). Split digraphs show both letters in place, with a ✨ on the magic e. Words with
  more than 4 letters to add stay read rounds, to keep each loop short.
- Rounds alternate read / write, 4 words per game. Zero penalty and thinking-pays rules as Goat
  Boat: a wrong picture says its own name and dims, a wrong letter wiggles back, gold pip on the
  first try, silver after a miss, glow after 2 misses or 9 s idle, every finished word is said
  again (“read it again to check”).
- **Variable rewards with new themes** (the parent asked for dragons, robots and Norse myths, not
  all goats and boats): each game has its own journey and 4 random endings, and all 4 first try
  guarantees a sticker.
- **Look: older and more epic** (the parent asked for an aesthetic for the boy he is becoming, with
  a different animation style for dragons and for the hammers of the gods). Dark, glowing,
  illustrated scenes instead of emoji characters; a dark glass card where the word to read stays
  dark-on-light (clearest for a new reader) and the picture and letter buttons stay bright.
  - Each scene is one SVG drawn by `games/year1/scene-kit.js`, with a **camera** that fits the
    scene to any screen. Above the card it is a strip; at the finale the card goes, the scene grows
    to fill the screen and the camera moves in on the action.
  - **Every word is a hit**: a sound, a shake of the scene, a flash and sparks, then the journey
    moves on (about 2–3 s, inside the 10–15 s loop).
  - **The finale** is short and cinematic (about 8–10 s): a build-up, a big moment (hatch, hammer
    catch, boot-up), then one of 4 random endings.
  - **Trophy card:** the reward card shows a picture of what he made (his dragon, Mjölnir, his
    robot) with its name, instead of an emoji. Dragons and robots get a random colour and name
    (*Emberclaw*, *Frostfang*, *Volt-7*…), so each game ends on something new to collect.
  - **Safety:** flashes are never more than 3 a second and never full white for long; with
    reduced motion there is no shaking, flashes are dim and the camera jumps instead of gliding.
- Which letters make the sound (`soundIndexes`): split digraphs = vowel, one consonant, e (the last
  such in the word: *athl[e]t[e]*); soft c = the first c before e, i or y (*pen[c]il*); y = the last
  y (*bab[y]*); anything else = the first place the letters appear.
- Accepts any chosen word whose `sound` is one of the game's sounds (picture words in the
  curriculum); typed words have no picture, so they are not used.
- **Sound families (optional, `cfg.families`, used by Game 10):** after a right answer a card under
  the word links the new spelling to one he already knows — “**ay** sounds like **ai** in r<u>ai</u>n” —
  and the voice says both words (“hay… like rain!”). The voice says words, never bare phonemes.

#### Game 7 – “Dragon Hatch” (Dragons / Volcano) — `games/year1/dragon-hatch.js`
- **Content:** magic e words, a-e, e-e, i-e, o-e, u-e (cake, kite, bone, flute…, set `y1a2-magic-e`).
- **Animation style: FIRE** — organic, glowing, smouldering. A volcanic lair at night with a blood
  moon, lava cracks and embers that drift up all the time.
- **Journey:** a black dragon egg sits in a ring of rocks. Each word cracks it open a little more:
  the crack glows, the light inside grows, the egg jolts, and from the second word it beats like a
  heart. The light is the colour of the dragon inside (a hint of what is coming).
- **Finale:** the egg fights to open and bursts into shards; the dragon grows out of the light,
  unfurls its wings and roars (shock ring, big shake). “You hatched Emberclaw!”
- **Endings (random):** breathes a cone of fire, flies a loop over the volcano, finds a treasure
  hoard, or shoots a fireball that bursts in the sky.
- **Trophy:** the dragon, one of six: Emberclaw (fire), Frostfang (ice), Venomtail (swamp),
  Stormwing (thunder), Shadowscale (shadow), Goldhorn (treasure).

#### Game 8 – “Bifrost Bridge” (Norse myths) — `games/year1/bifrost-bridge.js`
- **Content:** wh, ph, ew, oe, au, ey words (whale, phone, stew, toe, sauce, monkey…, set `y1a2-norse`).
- **Animation style: THUNDER** — sharp, sudden, high contrast. A storm at night over a chasm, snow
  falling, golden Asgard glowing on the far cliff.
- **Journey:** Thor (winged helmet, red cape, round shield) crosses the rainbow bridge. Each word
  calls down a lightning strike on the next rune stone: the rune glows ice-blue, that stretch of
  the bridge lights up in rainbow colours, and Thor strides on.
- **Finale:** “Thor calls his hammer!” Mjölnir spins down out of the storm into his raised hand,
  and lightning strikes it.
- **Endings (random):** thunder (three lightning strikes from the hammer), Odin's ravens fly in
  to say hello, the Bifrost beam blasts into the sky, or the northern lights dance over Asgard.
- **Trophy:** Mjölnir with its glowing runes.

#### Game 9 – “Bot Lab” (Robots) — `games/year1/bot-lab.js`
- **Content:** soft c, y (as in *baby*) and al words (city, pencil, puppy, teddy, walk, chalk…,
  set `y1a2-soft-c-y-al`).
- **Animation style: MECH** — hard, precise, mechanical. A dark robotics lab with a blueprint
  grid, an assembly pad and two screens: a build list (LEGS, BODY, ARMS, HEAD) and a power meter.
- **Journey:** each word slams the next part down onto the robot (legs, body, arms, head) with a
  clank and welding sparks; its line on the build list ticks and the power meter rises.
- **Finale:** boot-up: the chest core spins up, power hits 100%, the visor flickers on.
  “Volt-7 is online!”
- **Endings (random):** rocket boots (blasts off and lands), laser eyes zap three drones, a power
  punch shockwave, or an energy sword slash.
- **Trophy:** the robot, switched on, in its paint (Crimson, Cobalt, Emerald, Violet, Gold or
  Graphite) with its code name.

#### Game 10 – “Dino Dig” (Dinosaurs / Canyon) — `games/year1/dino-dig.js`
- **Why:** the Dec 2026 school gap sheet (`docs/curriculum/year1-focus-dec-2026.md`) lists eight
  Autumn 1 Phase 5 sounds that had no game on the hub (Orbit Defender was removed).
- **Content:** ay, ou, ie, ea, oy, ir, ue, aw words (hay, cloud, pie, leaf, boy, bird, blue, paw…,
  set `y1a1-pictures`). Each sound has a **sound family** card: ay = ai (rain), ou = ow (cow),
  ie = igh (night), ea = ee (tree), oy = oi (coin), ir = ur (turn), ue = oo (moon), aw = or (fork).
- **Animation style:** Dragon Hatch's (the parent says he responds to it best): dark, glowing,
  illustrated, in amber. A canyon at night: smoking volcano, moon, fern silhouettes, fireflies,
  a lantern by the dig and a layered rock wall with a fossil inside.
- **Journey:** each word swings a glowing pickaxe at the next rock patch (tail, legs, ribs, then
  the skull last): rock shards fly, the patch breaks away and the bones under it glow in the
  colour of the dinosaur to come. From the third word the fossil pulses.
- **Finale:** the rock fights to let go, the wall crumbles, and the skeleton comes to life as a
  dinosaur that roars (shock ring, big shake). “You found Thunderjaw!”
- **Endings (random):** stomps three times and shakes the canyon, races across the canyon and
  back, roars at the moon, or wakes the volcano.
- **Trophy:** the dinosaur, one of six: Thunderjaw (Tyrannosaurus), Sailback (Spinosaurus, with a
  sail), Hornblade (Ceratosaurus, nose horn), Stonebite (Allosaurus, brow horns), Frillfang
  (Dilophosaurus, twin crests), Amberking (golden T. rex).

### Game 11 – “Bot Battle” (Robots vs Storm Bots, sentence reading) — `games/year1/bot-battle.js`

The first game for **sentences**. Full design: `docs/bot-battle-design.md`. He reads a battle
order (*Clunk, stomp the big green bot.*) and carries it out by tapping the hero, an action icon
and a Storm Bot, then GO. The Robot Crew transform (vehicle ↔ robot) and beat Darkstorm in a boss
order. Like Torch Quest it **replaces the zero-failure rule** (three shields a mission) so guessing
cannot win: the order is never spoken before he acts, every word decides a choice, GO needs time
to read, and only two words an order can be read to him. Six missions build from one choice to
two-sentence orders. Progress and a grown-up summary of his errors: `y1Battle`.

## Adding a new game
1. Put it in `games/year1/<name>.js` exporting `init<Name>(container, words, onBack)`.
2. Use `createShell` from `phonics/engine.js` and `buildPool` from `phonics/practice.js`.
3. Register it in the `YEAR1_GAMES` list in `main.js`.
4. Add a smoke test to `test-year1.js`.

A new read-and-write game (like Games 7–10) only needs a starter set, the sounds it accepts and a
scene: call `createReadWriteGame` from `games/year1/read-write.js` and add its `DEFAULTS` to the
`RW_GAMES` list in `test-year1.js`. Draw the scene with `createStage` from
`games/year1/scene-kit.js` (design box 800 × 300; paint the backdrop well past it; animate inner
groups, not ones with a `transform` attribute), give it its own animation style, and return a
`trophy()` picture from the finale.
