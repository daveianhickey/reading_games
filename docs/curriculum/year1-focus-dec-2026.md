# Year 1 Focus List – School gaps, December 2026 (PhonicsTracker)

Source: two PhonicsTracker print-outs dated **14 Dec 2026**, listing the sounds and words the
learner is **not yet secure with**. They replace the Autumn sheets in
`year1-focus-weak-spots.md` (kept as history: the four Robot Stories and Torch Quest Worlds 1–5
were built on it, and its now-secure items stay in rotation as revision).

Every item already exists in `phonics/curriculum.js`. The lists live in
`SCHOOL_GAP_GPC_IDS` / `SCHOOL_GAP_WORDS` (`phonics/curriculum.js`, re-exported as
`CURRENT_GPC_IDS` / `CURRENT_WORDS` from `stories/decodable.js`) and appear first in the
selector as the term **School gaps · Dec 2026** (set ids `y1-gaps-sounds`, `y1-gaps-words`).

## Sheet 1: “K1 Aut 1 GPC, K1 Aut 2 GPC, Phase 2 GPC, Phase 3 GPC” — 20 sounds

| Grapheme | Item id | From | Where he practises it |
| --- | --- | --- | --- |
| ay | `ay` | Autumn 1 | Dino Dig (Game 10), Torch Quest World 7 |
| ou | `ou` | Autumn 1 | Dino Dig |
| ie | `ie` | Autumn 1 | Dino Dig, Torch Quest World 7 |
| ea | `ea` | Autumn 1 | Dino Dig, Torch Quest World 7 |
| oy | `oy` | Autumn 1 | Dino Dig |
| ir | `ir` | Autumn 1 | Dino Dig, Torch Quest World 7 |
| ue | `ue` | Autumn 1 | Dino Dig |
| aw | `aw` | Autumn 1 | Dino Dig, Torch Quest World 7 |
| ew | `ew` | Autumn 2 | Bifrost Bridge |
| oe | `oe` | Autumn 2 | Bifrost Bridge |
| au | `au` | Autumn 2 | Bifrost Bridge |
| i_e | `i-e` | Autumn 2 | Dragon Hatch, Torch Quest World 6 |
| o_e | `o-e` | Autumn 2 | Dragon Hatch, Torch Quest World 6 |
| y (baby) | `y-baby` | Autumn 2 | Bot Lab |
| ai | `ai` | Phase 3 | Torch Quest World 2 (+ ay in World 7) |
| igh | `igh` | Phase 3 | Torch Quest World 2 (+ ie in World 7) |
| ur | `ur` | Phase 3 | Torch Quest World 3 (+ ir in World 7) |
| air | `air` | Phase 3 | Torch Quest World 4 |
| ure | `ure` | Phase 3 | Torch Quest World 5 |
| er | `er` | Phase 3 | Torch Quest World 5 |

Now secure (on the Autumn sheet, not on this one): ch, th, nk, oo (spoon), ar, oo (book), or, oi, ear.

## Sheet 2: “EY all HRSW” (high-frequency words gaps) — 27 words

All are items in `y1-cew` / `y1a1-hrsw` (ids `w-<word>`).

| | | | | | |
| --- | --- | --- | --- | --- | --- |
| me | her | you | they | what | so |
| have | were | out | like | some | come |
| do | children | oh | people | Mr | Mrs |
| your | should | would | could | asked | house |
| mouse | water* | want | | | |

\* *water* is printed fainter than the others on the sheet; it may be nearly secure.

Now secure (on the Autumn sheet, not on this one): the, put, of, to, go, into, pull, his, he,
buses, we, be, push, was, my, all, are, ball, tall, when, said, there, little, one, love, their,
ask, very.

## How the app uses this list

- **Selector:** “School gaps · Dec 2026” comes first; *Choose all* picks a sheet in one tap.
- **Starter sets** (used when nothing is chosen): Bot Snap, Mech Builder and Rocket Bay use
  words and sounds from these sheets.
- **Torch Quest review:** each level's 3 review words prefer items on these sheets when they
  are as weak as other items (`onSchoolGapSheet` in `quest/mastery.js`).
- **Dino Dig** (Game 10) and **Torch Quest World 7** practise the eight Autumn 1 sounds that had
  no game.
