# Plan: December 2026 school gap sheets

Status: **proposal, not built.** Source: two PhonicsTracker print-outs dated 14 Dec 2026
(“EY all HRSW” gaps, and “K1 Aut 1 GPC, K1 Aut 2 GPC, Phase 2 GPC, Phase 3 GPC” gaps).
They replace the Autumn sheets in `docs/curriculum/year1-focus-weak-spots.md`.

## 1. Review: what changed, what is missing

### Words (27, all already curriculum items `w-…`)

me, her, you, they, what, so, have, were, out, like, some, come, do, children, oh, people,
Mr, Mrs, your, should, would, could, asked, house, mouse, water, want.

*water* is printed fainter than the rest; check with school whether it is nearly secure.

- **Missing from the repo: none.** All 27 are on the old 55-word focus list and in Torch Quest
  (Worlds 1–5).
- **Now secure (dropped from the sheet), 28:** the, put, of, to, go, into, pull, his, he, buses,
  we, be, push, was, my, all, are, ball, tall, when, said, there, little, one, love, their, ask,
  very.

### Sounds (20, all already curriculum items)

| Sound | Item id | Picture words (`sound`) | Hub game | Torch Quest | Story |
| --- | --- | --- | --- | --- | --- |
| ay | `ay` | **none** | **none** (Orbit Defender, off the hub) | **no** | no |
| ou | `ou` | **none** | **none** (Orbit Defender) | **no** | no |
| ie | `ie` | **none** | **none** (Orbit Defender) | **no** | no |
| ea | `ea` | **none** | **none** (Orbit Defender) | **no** | no |
| oy | `oy` | **none** | **none** (Orbit Defender) | **no** | no |
| ir | `ir` | **none** | **none** (Orbit Defender) | **no** | no |
| ue | `ue` | **none** | **none** (not even in Orbit Defender's defaults) | **no** | no |
| aw | `aw` | **none** | **none** (Orbit Defender) | **no** | no |
| ew | `ew` | stew, screw, newt… | Bifrost Bridge | no | no |
| oe | `oe` | toe, doe, tiptoe | Bifrost Bridge | no | no |
| au | `au` | launch, sauce, astronaut | Bifrost Bridge | no | no |
| i-e | `i-e` | kite, bike… | Dragon Hatch | World 6 | no |
| o-e | `o-e` | bone, rope… | Dragon Hatch | World 6 | no |
| y (baby) | `y-baby` | baby, puppy… | Bot Lab | no | no |
| ai | `ai` | — | (Rocket Bay if picked) | World 2 | Hook |
| igh | `igh` | — | (Rocket Bay if picked) | World 2 | Torch |
| ur | `ur` | — | (Rocket Bay if picked) | World 3 | Airlift |
| air | `air` | — | (Rocket Bay if picked) | World 4 | Airlift |
| ure | `ure` | — | (Rocket Bay if picked) | World 5 | Airlift |
| er | `er` | — | (Rocket Bay if picked) | World 5 | Airlift |

- **Missing from the repo: none as curriculum items.** But the eight **Autumn 1 Phase 5 sounds
  (ay, ou, ie, ea, oy, ir, ue, aw) are effectively unpractised**: no picture words, no hub
  game since Orbit Defender was removed, not in Torch Quest, not in a story. Only Rocket Bay
  reaches them, and only if a grown-up picks them in “What shall we practise?”.
- **Now secure (dropped):** ch, th, nk, oo (spoon), ar, oo (book), or, oi, ear.

### Stale defaults

- **Bot Snap's starter set is now entirely secure words** (the, to, no, go, put, into, of,
  pull, is, as).
- **Mech Builder's starter set is mostly secure** (only house, mouse, water, want are gaps).
- Rocket Bay's starter set is a-e…u-e plus house, mouse, water, want, very: half right.
- `FOCUS_GPC_IDS` / `FOCUS_WORDS` (`stories/decodable.js`) still hold the Autumn lists.

## 2. Assessment

1. **The eight Autumn 1 Phase 5 sounds are the real gap** and need their own game. They are
   alternative spellings of sounds he already knows (ay = ai, ir = ur, ie = igh, ue = ew, aw = au,
   ea = ee, oy = oi, ou = ow). The read-and-write engine (Games 7–9) fits: its READ round shows the
   word with the sound's letters marked and asks for the picture, which is the “see the letters,
   say the sound” skill the PhonicsTracker flashcards test. It just needs picture words and a scene.
2. **Torch Quest is the strongest engine** (mastery tiers, anti-guessing), so the new sounds
   should also go in as **World 7**. That is the biggest piece of work (a boss and a new terrain
   feature per world), so it comes last.
3. **The 27 words are covered** by Torch Quest but spread thinly among 28 secure words. Make the
   current gaps come up more often: in Torch Quest's review picks, and in the word games' starter
   sets.
4. ew, oe, au, i-e, o-e, y-baby: already have good games. No new game; Torch Quest World 7/8 can
   revisit them later.
5. ai, igh, ur, air, ure, er: covered by Torch Quest Worlds 2–5 and three stories. They gain
   most from being paired with their new alternatives (ai/ay, igh/ie, ur/ir/er) in Phase 2 and 3.

## 3. Plan (three phases, each shippable alone)

### Phase 1 – Point everything at the new sheets (small)

1. **Docs.** Add `docs/curriculum/year1-focus-dec-2026.md` with both sheets (same layout as
   `year1-focus-weak-spots.md`, item ids beside each entry). Mark the Autumn file as history.
   Update `CLAUDE.md` (reference docs list).
2. **Lists** (`stories/decodable.js`): add `CURRENT_GPC_IDS` (20) and `CURRENT_WORDS` (27).
   Keep `FOCUS_GPC_IDS` / `FOCUS_WORDS` unchanged: the four stories and Worlds 1–5 are built
   and tested against them, and the dropped items stay useful as revision.
3. **Selector** (`phonics/curriculum.js` + `phonics/selector.js`): a new term entry
   `{ id: 'y1-school-gaps', title: 'School gaps · Dec 2026' }` with two sets that **reuse the
   existing item objects** (`y1-gaps-sounds`, `y1-gaps-words`), so one tap selects the current
   sheet. No new item ids.
4. **Starter sets.** Bot Snap → current words that have a spelling clue (e.g. have, were, some,
   come, your, would, could, want). Mech Builder → current words (house, mouse, water, want,
   should, would, could, people, children, asked, they, were). Rocket Bay → keep i-e, o-e; swap
   a-e, e-e, u-e for ay, ir, ie; words → house, mouse, water, want, could.
5. **Torch Quest review bias** (`quest/mastery.js` `pickGateItems`): when choosing a level's
   review words, items in `CURRENT_WORDS` / `CURRENT_GPC_IDS` win ties with other items (still
   weakest and rustiest first). This changes *which words* come back, never the plates, so the
   fair-plate rules and the guessing-bot test are untouched.
6. **Tests.** `test-year1.js`: the new sets resolve to existing items only, and the counts are 20 and 27.
   `test-quest.js`: review picks prefer current items when tiers are equal. Update the
   selector counts in the curriculum test.

### Phase 2 – Game 10: read-and-write for ay, ou, ie, ea, oy, ir, ue, aw (medium)

1. **Picture words** (`phonics/curriculum.js`): a new set `y1a1-pictures` in the Autumn 1 term
   with `sounded(word, emoji, clue, gpcId)`. Shortlist (each must pass the decodable checker;
   words of 4 letters or fewer get WRITE rounds):

   | Sound | Candidates |
   | --- | --- |
   | ay | hay 🌾, tray, crayon 🖍️, spray, play, day |
   | ou | cloud ☁️, mouth 👄, couch 🛋️, shout 📢, count 🔢 (not house/mouse: they are HRSWs) |
   | ie | pie 🥧, tie 👔, fries 🍟, flies 🪰 |
   | ea | tea 🍵, leaf 🍃, seal 🦭, peach 🍑, beach 🏖️, bean 🫘 |
   | oy | boy 👦, toy 🧸, oyster 🦪, cowboy 🤠 |
   | ir | bird 🐦, girl 👧, shirt 👕, skirt 👗, first 🥇 |
   | ue | glue, blue 🔵, clue 🔍, statue 🗽 |
   | aw | paw 🐾, saw 🪚, claw, straw 🥤, yawn 🥱, prawn 🦐, hawk 🦅 |

   Drop any with a weak or ambiguous emoji (e.g. tray, glue) after a look on the device.
2. **Sound-family badge** (`games/year1/read-write.js`, optional `cfg.families`): after a right
   READ answer, show a small card linking the new spelling to the one he knows, e.g.
   “**ay** says the same as **ai** in r**ai**n”, and say the two key words (“hay… rain”). The
   voice says words, not bare phonemes (browser speech can't say phonemes reliably).
   Off for Games 7–9 unless turned on.
3. **The game** `games/year1/<name>.js`: `createReadWriteGame(..., { sounds: [ay, ou, ie, ea,
   oy, ir, ue, aw], defaults: [...], families, scene })`, a new `scene-kit.js` style, named
   finales, and registration in `YEAR1_GAMES` (`main.js`). Theme to choose (§4).
4. **Spec and docs:** add “Game 10” to `docs/year1-game-design-guidelines.md` and the code map
   in `CLAUDE.md`.
5. **Tests:** the shared read-write tests (`RW_GAMES` in `test-year1.js`) cover renders,
   pips, back and rounds. Add: every sound has ≥ 4 decodable picture words, `soundIndexes` marks
   the right letters (e.g. b**oy**, c**ow**b**oy** → the oy only, st**a**t**ue** → ue), and the
   family badge shows after a right READ answer.

### Phase 3 – Torch Quest World 7 “sound families” (large)

> **Built** as *Fossil Canyon* (dinosaur dig, parent's choice): see `docs/torch-quest-design.md` §8d.
> The tricky words were left out of World 7 (they are already World 1–5 items; the review bias
> brings them back instead), each sound has 6 words, and the new terrain is rolling boulders.

1. **School sounds** (`stories/decodable.js`): add `AUTUMN1_QUEST_GPC_IDS = ['ay', 'ir', 'ie',
   'ea', 'aw']` (like `AUTUMN2_QUEST_GPC_IDS`).
2. **World 7** (`quest/content.js`, new level ids `7-1`…`7-5`, never renumbered). Each level
   pairs a new spelling with the one he knows and carries 2–3 of the 27 current words:

   | Level | Sounds | Words |
   | --- | --- | --- |
   | 7-1 | ay: day, play, stay, tray, spray | they, were, what |
   | 7-2 | ir: bird, girl, shirt, first, third | your, should, would |
   | 7-3 | ie: pie, tie, cried, fries, flies | could, people, children |
   | 7-4 | ea: tea, sea, leaf, seat, beach, dream | some, come, have |
   | 7-5 | aw: saw, paw, claw, yawn, straw; ay, ir mix | asked, want, water |

   Check first whether the content tests allow a word item to appear in two worlds. If not, leave
   the words out of World 7 and rely on the Phase 1 review bias.
3. **Quest Log** sentences for 7-1…7-5 and the boss (`quest/story.js`), decodable with these sounds.
4. **Boss and terrain** (`quest/runner.js`, `quest/level.js`): one new terrain feature and a
   boss with phases, as for World 6. Theme to choose (§4).
5. **Word bank:** add wrong-plate words for the new targets if the fair-plate tests name a
   short target (`quest/wordbank.js`), never new targets.
6. **Docs/tests:** design doc §8 and §11, `CLAUDE.md` (six → seven worlds). Full `npm test`
   including the guessing-bot simulation must stay green.
7. **Later, World 8:** ou, oy, ue (with ew), and a revisit of au, oe, y-baby.

### Optional – Robot Story 5

A fifth story targeting ay, ea, ir, aw plus 6–8 current words (they, were, your, could, people,
asked…), following `docs/robot-stories-design.md`. Needs one or two new backgrounds.

## 4. Decisions needed before building

1. **Order:** Phase 1 → 2 → 3 recommended. Phase 1 alone fixes the stale starter sets.
2. **Game 10 theme:** robots, dragons and Thor are taken. Ideas: a deep-sea submarine rescuing
   a sea creature, a dinosaur dig, a space station. Or reuse the mech style.
3. **World 7 theme and boss** (a new terrain feature plus a three-phase boss, like Dragon Peak).
4. **Now-secure items:** recommended to keep them in rotation as light revision (they still come
   back through Torch Quest review) rather than removing them.
5. **water:** faint on the sheet. Keep it as a current word unless school says it is secure.
