# Year 1 Focus List – Weak Spots (from school, PhonicsTracker)

> **History (Autumn 2026).** Replaced by the December sheets in
> `year1-focus-dec-2026.md`. Kept because the Robot Stories and Torch Quest Worlds 1–5 are built
> on this list (`FOCUS_GPC_IDS` / `FOCUS_WORDS`).

Source: two PhonicsTracker print-outs from school, showing the sounds and words the
learner is **not yet secure with**. Everything not on these sheets is treated as secure.
These are the **priority targets** for the Robot Stories (`docs/robot-stories-design.md`)
and can be used as a default selection in the Year 1 games.

Every item below already exists in `phonics/curriculum.js`, so no new items are needed.
Use the ids in the right-hand column (planned focus set id: `y1-focus`).

## Sheet 1: Phase 2 & Phase 3 GPCs not yet secure — 15 GPCs

| Grapheme | Sound as in | Existing item id | Story word ideas |
| --- | --- | --- | --- |
| **ch** | chip | `ch` | chop, chomp, rich, munch, Torch, charge |
| **th** | thumb | `th` | this, that, then, thud, thin, with, moth |
| **nk** | wink | `nk` | tank, clank, clunk, think, honk, bunk |
| **ai** | rain | `ai` | rain, chain, rail, tail, wait, paint |
| **igh** | night | `igh` | night, light, bright, fight, might, high |
| **oo** (spoon) | spoon | `oo-spoon` | zoom, boom, moon, cool, tool, roof |
| **ar** | car | `ar` | car, star, dark, park, spark, hard, sharp |
| **ur** | turtle | `ur` | turn, burn, hurt, surf, turbo |
| **oo** (book) | book | `oo-book` | look, hook, took, good, wood, foot |
| **or** | fork | `or` | storm, torch, horn, sort, for, port |
| **oi** | coin | `oi` | oil, coin, foil, boil, join, point |
| **ear** | hear | `ear` | gear, near, hear, clear, fear, year |
| **air** | hair | `air` | air, chair, fair, pair, stairs |
| **ure** | cure | `ure` | pure, cure, sure* , secure* |
| **er** | hammer | `er` | power, tower, laser, booster, under, faster |

\* *sure*/*secure* are not fully decodable at Phase 3; use them only in names or with the
read-aloud help. **ure** has few decodable words, so stories carry it mostly through a
named object (e.g. the *Pure Core*).

Not on the sheet (so treated as secure): ck, qu, ng, oa, ow (cow / snow).

## Sheet 2: Harder to Read & Spell words not yet secure — 48 words

Sheet title “EY all HRSW”. All 48 already exist as items in `y1-cew` / `y1a1-spelling`.

| | | | | | |
| --- | --- | --- | --- | --- | --- |
| the | put | of | to | go | into |
| pull | his | he | buses | we | me |
| be | push | was | her | my | you |
| they | all | are | ball | tall | |
| when | what | said | so | have | |
| were | out | like | some | come | |
| there | little | one | do | children | |
| love | oh | their | people | Mr | |
| Mrs | your | ask | should | would | |

A faint row from the next sheet shows **could, asked, house, mouse, water, want, very**.
The parent confirmed these are on the focus list too, so the full list is **55 words**
(`FOCUS_WORDS` in `stories/decodable.js`).

## How the stories use this list

- Each story picks **2–5 focus GPCs** and **4–8 focus HRSWs** and repeats each at least
  3 times across the story (spaced repetition inside one sitting).
- Every other word in a story must be *decodable* with the GPCs taught so far (Phase 2 & 3 plus
  Autumn 1 Phase 5), or be a tricky word. `test-stories.js` checks this word by word.
- Robot names are built from focus GPCs so that reading the hero’s name is itself practice.
