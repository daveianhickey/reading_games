# reading_games – project context

Reading games for young children, built with vanilla JS + Vite (no framework).
`index.html` → `main.js` (hub, always the opening screen; parent word setup opens from the word games) → games loaded on demand.

## Three strands

1. **Word games** (`games/*.js`: Bubble Pop, Memory Match, Rocket Race). Sound Spotter
   (`games/sound-spotter.js`) is no longer on the hub; its file is kept.
   A grown-up types 3–10 words (stored in `localStorage.readingWords`); these games use those words.
   Memory Match says each card's word as it flips (and again on a match), and turns one card
   per round into a 🔊 sound card (says its word, shows no text),
   so matching it needs actual reading rather than shape-matching. It's a favourite, so keep
   changes to it small.
2. **Year 1 phonics games** (`games/year1/*.js`) for a Year 1 learner (age 5–6) with ADHD.
   They practise GPCs (grapheme–phoneme correspondences) and tricky words from the school
   curriculum, and don't need typed words. The learner picks what to practise on the
   **“What shall we practise?”** screen (`phonics/selector.js`, opened from the hub).
3. **Robot Stories** (`stories/`): short illustrated page-turning robot stories (Torch, Clunk,
   Hook, Airlift vs Darkstorm) written around the learner's school weak spots. Opened from the
   “Robot Stories” banner in the Year 1 section of the hub.

## Year 1 reference documents (read before changing Year 1 games)

- `docs/year1-game-design-guidelines.md`: developmental psychology basis and the rules every
  Year 1 game must follow (audio-first, zero-failure penalty, 3–5 interaction rounds,
  10–15 s feedback loops, variable rewards, errorless hints), plus the spec for every game (Games 7–10 share the read-and-write engine
  and the darker, more epic look of `scene-kit.js`: a fire style for dragons, a thunder style for the Norse game, a mech style for robots, and Dragon Hatch's style in amber for Dino Dig).
- `docs/curriculum/*.md`: curriculum content per school term, as given by the school.
  - `docs/curriculum/year1-autumn-term-1.md`: Autumn 1 revised/new Phase 5 sounds with
    catchphrases, the Phase 2 & 3 GPC tracker, HRSWs and spelling words.
  - `docs/curriculum/year1-oa-read-and-write.md`: the 'oa' Read and Write homework sheet
    (goat, boat, coat…), broken down into read / write / check tasks.
  - `docs/curriculum/year1-common-exception-words.md`: the full Year 1 common exception
    words list (words already in Autumn 1 are reused, not duplicated).
  - `docs/curriculum/year1-focus-weak-spots.md`: the learner's weak spots from school
    (15 GPCs + 48 HRSWs not yet secure), mapped to existing curriculum item ids.
  - `docs/curriculum/year1-focus-dec-2026.md`: **the current school gap sheets** (14 Dec 2026:
    20 sounds, 27 words), the “School gaps · Dec 2026” selector term (`SCHOOL_GAP_GPC_IDS` /
    `SCHOOL_GAP_WORDS` in `phonics/curriculum.js`) and where each item is practised. The older
    `year1-focus-weak-spots.md` is history but still the basis of the stories and Worlds 1–5.
  - `docs/curriculum/year1-autumn-term-2.md`: the Autumn 2 list (14 sounds: 12 re-listed from
    Autumn 1 with some new catchphrase wording, plus new `y` as in *baby* and `al` as in *walk*),
    and the app's picture words for each sound (not from school).
- `docs/robot-stories-design.md`: design for **Robot Stories** (read before changing stories):
  short illustrated, page-turning robot stories written around the focus weak spots.
  Story rules, cast, art direction, reader UX, technical plan and open questions.

- `docs/bot-battle-design.md`: design for **Bot Battle** (Game 11, sentence reading) and the
  Quest Log check in Torch Quest (§7): why sentences went badly, the teaching approach, missions,
  the rules that stop guessing, and the grown-up summary. Read before changing either.

- `docs/torch-quest-design.md`: design for **Torch Quest** (read before changing it): a
  side-scrolling platform adventure with hearts, a world map and per-word mastery, and a
  Quest Log sentence to read after every stage (§13h). It
  deliberately replaces the zero-failure rule so that guessing cannot win. §8 has the
  level-by-level plan and the world-by-world skill ladder; §8c is World 6 (Dragon Peak, Autumn 2
  sounds, springs / chasms / drones, three-phase boss); §8d is World 7 (Fossil Canyon, Dec 2026 gap
  sounds ay / ir / ie / ea / aw, rolling boulders, pterodactyl boss); §11 lists what is built (seven worlds and
  bosses) and what is not.

## Year 1 code map

| File | Role |
| --- | --- |
| `phonics/curriculum.js` | Runtime copy of the curriculum (`TERMS` → sets → items). Single source for games. |
| `phonics/practice.js` | Educational layer: saved selection (`y1Selection`), `buildPool` (selection → game targets, falls back to game defaults), distractors, target sequencing, progress (`y1Progress`). |
| `phonics/engine.js` | Engagement layer: `createShell` (top bar, pips, 🔊, hints, reward overlay, timer cleanup), speech (`say`/`sayItem`), Web Audio `sfx`, particles, drag-and-drop, sticker collection. |
| `phonics/selector.js` | “What shall we practise?” picker. |
| `games/year1/rocket-bay.js` | Game 2 – catchphrase → pod, split digraphs + HRSWs. |
| `games/year1/bot-snap.js` | Game 3 – conveyor snap, spelling words. |
| `games/year1/orbit-defense.js` | Game 4 – shield ring, Phase 5 alternative spellings. Removed from the hub (`YEAR1_GAMES`); file and tests kept. |
| `games/year1/mech-builder.js` | Game 5 – drag the word plate into the gap in a sentence, mixed tricky words. |
| `games/year1/goat-boat.js` | Game 6 – 'oa' words: read the word → tap its picture, then write it (picture → letters round `oa`). |
| `games/year1/read-write.js` | Shared engine for Goat Boat-style games (Games 7–10, optional `families` card): `createReadWriteGame(container, words, onBack, cfg)`, `soundIndexes` (which letters make a word's sound, incl. split digraphs / soft c / final y), `wordSlots`. Goat Boat itself does not use it. |
| `games/year1/scene-kit.js` | Illustrated SVG scenes for Games 7–10: `createStage` (800 × 300 design box, a camera that fits any screen and zooms for the finale, shake, flash, lightning, embers, shards, rings, particles) and `trophy()` for the reward card. |
| `games/year1/dragon-hatch.js` | Game 7 – magic e words (a-e, e-e, i-e, o-e, u-e): hatch a dragon egg. Fire style; six named dragons. |
| `games/year1/bifrost-bridge.js` | Game 8 – wh, ph, ew, oe, au, ey words: Thor crosses the rainbow bridge to Asgard. Thunder style; Mjölnir finale. |
| `games/year1/bot-lab.js` | Game 9 – soft c, y (baby), al words: build a robot, one part per word. Mech style; boot-up finale, named robots. |
| `games/year1/dino-dig.js` | Game 10 – ay, ou, ie, ea, oy, ir, ue, aw words (Dec 2026 gap sheet): dig a fossil out of a canyon wall, one rock patch per word, with a sound-family card (ay = ai in rain). Dragon Hatch's look in amber; the fossil comes to life as one of six named dinosaurs. |
| `games/year1/bot-battle.js` | Game 11 – **sentence reading**: read a battle order (*Hook, grab the little blue bot.*) and carry it out; the Robot Crew transform and beat Darkstorm's Storm Bots. Six missions, three shields, the order is never spoken before he acts. Design: `docs/bot-battle-design.md`. |
| `games/year1/orders.js` | Bot Battle pure logic: `MISSIONS`, `makeOrder` (every word decides a choice), `checkOrder`, `createBattle` (shields, scans, stars), progress `y1Battle` with a grown-up summary of the log. |
| `test-year1.js` | jsdom tests (`npm test`). |
| `test-battle.js` | Bot Battle tests, incl. a guessing bot that must win under 5% of missions (part of `npm test`). |

### Robot Stories code map

| File | Role |
| --- | --- |
| `stories/index.js` | `STORIES` in reading order (each unlocks the next). |
| `stories/episodes/*.js` | One story each: targets, star words, crew, pages (sentences + scene + alt), quiz. |
| `stories/decodable.js` | Focus lists (15 GPCs, 55 words), the Autumn 2 sound lists (`AUTUMN2_GPC_IDS`, `AUTUMN2_QUEST_GPC_IDS` for Torch Quest World 6), `AUTUMN1_QUEST_GPC_IDS` (World 7), the Dec 2026 gap lists (`CURRENT_GPC_IDS`, `CURRENT_WORDS`) and the word checker (`unreadableWords`, `gpcHits`, `findGpc`). Curriculum picture words (items with a `sound`) are checked by sounding out, not treated as tricky. |
| `stories/robots.js` | SVG cast: `robotSVG(id, { mode: 'robot' | 'vehicle', holding })`. |
| `stories/reader.js` | `initRobotStories(container, words, onBack)`: shelf, meet page, reader, quiz, reward, progress (`y1Stories`). Background list `BACKGROUNDS`. |
| `public/stories/bg/*.webp` | AI-generated backgrounds (no characters or text). |
| `test-stories.js` | Content rules + reader tests (part of `npm test`). |

### Adding a Robot Story

1. Pick 2–5 GPCs from `FOCUS_GPC_IDS` and 4–8 words from `FOCUS_WORDS` (`stories/decodable.js`).
2. Copy an episode in `stories/episodes/`, write 10–20 sentences (1–4 per page, 3–10 words each),
   following the narrative shape in `docs/robot-stories-design.md` §3. Include one
   `interaction: { type: 'transform', robot }` page. Names go in `starWords`.
3. Each page's `scene` uses a background id from `BACKGROUNDS` and robots from `ROBOTS`. For a new
   background, generate it with the prompt pattern in the design doc §6, save it at 1200×800 webp in
   `public/stories/bg/`, and add it to `BACKGROUNDS`.
4. Add the story to `STORIES` and run `npm test`: the checker lists any word he can't read yet and
   any target used fewer than 3 times.

### Torch Quest code map

| File | Role |
| --- | --- |
| `quest/content.js` | `WORLDS` → levels → items (7 worlds), each world's skill settings (plates, gate floor, flag, obstacles, boss incl. `look` / `phases` / `drops`, World 6–7 `intro`), `HOMOPHONES`, `NEAR_SOUNDS` (vowel pairs the voice blurs, e.g. tool/tall: kept out of hear-it gates and spoken slower), `DISTRACTOR_WORDS` (older wrong-plate list). `LEVELS` is every stage in order (5 levels + boss per world). |
| `quest/mastery.js` | Pure logic: tiers (Scrap → Gold), 3 ticks to go up, one tier per day, rust, `pickGateItems` (review prefers words on the latest school gap sheet), level / world / boss-door unlocks, `doorGoal` (which of a world's words still need to go up for its door). Storage `y1Quest`. |
| `quest/gates.js` | Pure logic: builds a gate's plates for a word at a tier (hear it, look-alikes, Silver read it then find the 🔊 plate that says it, Gold sentence) with the fair-plate rules (design §5a): same first letter, same length, same ending where possible, no odd-one-in, no sound-alikes; alien words only for two-letter words. |
| `quest/clues.js` | `CLUES`: the Gold sentence (picture, gap sentence, look-alikes that would also fit) for every sound word; tricky words use their curriculum clue. |
| `quest/wordbank.js` | `WORD_BANK`: ~600 wrong-plate words (not targets, not from school, never scored; see below). Add words here if the alien-word test names a 3+ letter target. |
| `quest/run.js` | Pure logic: one attempt at a level: hearts, one answer per gate, mid-level flag, stars, overheat guard, Turbo (3 right in a row), ramp (5 in a row). |
| `quest/rewards.js` | Mystery crate roll at the flag (bolts, big bolts, sticker; bosses always a sticker). |
| `quest/level.js`, `quest/runner.js` | Seeded course generator and the canvas runner (auto-run, tap to jump, a `THEMES` look per world, boss drone, Turbo car mode, ramp jumps, jet to the flag after a last gate with all three hearts: `setPlane`). Bumps cost bolts, never hearts; boxes never break, even for the car (jump them). Terrain adds one new thing per world: wider holes, more boxes, hole-then-box combos, raised ground (`ledges`); World 6 adds three: `springs` to a sky path of `platforms`, lava `chasms` with a bobbing stone, stompable `drones`; World 7 adds rolling `boulders`. Scorch (World 6 boss, a dragon) and Skyjaw (World 7, a pterodactyl) have 3 phases (`bossPhase`, sprites in `BOSS_LOOKS`). |
| `quest/story.js` | `STORY`: the Quest Log, one decodable sentence per stage (keyed by level id) that tells the quest and leads up to each boss; `STORY_NAMES`. Each has a `check` (a spoken question and three pictures, first one right): the crate only opens for a right answer first time without *Read it to me* (`docs/bot-battle-design.md` §7). Shown after the Forge, before the crate (design §13h). |
| `quest/index.js` | `initTorchQuest(container, words, onBack)`: world map, level, plates, Turbo meter, boss fuse, power-down, flag, Forge, Quest Log sentence, mystery crate, Story so far and Training Bay screens. |
| `test-quest.js` | Rules, a guessing bot (must almost never finish a level) and screen tests (part of `npm test`). |

**Two kinds of words in Torch Quest (keep them apart):**
- **Target words** are what he is learning: the only words that are spoken, tested, scored and
  turned into word blocks. They come **only** from the school lists: the focus words and focus
  sounds in `docs/curriculum/year1-focus-weak-spots.md` (Worlds 1–5) and three Autumn 2 sounds,
  a-e, i-e, o-e (World 6, `docs/curriculum/year1-autumn-term-2.md`) and five Dec 2026 gap-sheet sounds,
  ay, ir, ie, ea, aw (World 7, `docs/curriculum/year1-focus-dec-2026.md`), via `phonics/curriculum.js`,
  with each sound practised through decodable example words. They live in `WORLDS` in
  `quest/content.js`.
- **Wrong-plate words** are never the answer, never taught and never scored. They exist so
  wrong plates can follow the fair-plate rules (same first letter, same length, same ending where
  possible; design doc §5a). They are **not** from the school: they were chosen by hand and
  checked as decodable. They live in `WORD_BANK` (`quest/wordbank.js`) and the older
  `DISTRACTOR_WORDS` (`quest/content.js`). Target words are also used as wrong plates for each
  other.
- To change what he learns, edit the curriculum and `WORLDS`, never the word bank. To fix a gate
  that lacks good wrong plates, add words to `WORD_BANK`, never new targets. Rules for bank
  words: a real, everyday word a 5-year-old might meet; decodable (the test checks); nothing
  rude, scary or adult; not a sound-alike of a target (add pairs to `HOMOPHONES`); lower case
  (titles like *Mr* stand out). The parent may prune the bank; the tests say if a target is
  left short.
- Rewards and fun (Turbo, Forge, crates; design doc §13) must be earned by reading or be neutral to
  it: they may never change which plates a gate shows or make a gate easier to guess.
- Don't loosen the fair-plate rules in `quest/gates.js` to make a gate easier: they stop the
  first-letter and length shortcuts he really used. The shortcut-player test in
  `test-quest.js` must stay green.

To add a level: add it to a world in `WORLDS` in `quest/content.js` (2–4 focus words and one or
two focus GPCs with decodable words, plus its Quest Log sentence in `quest/story.js`; a new school sound must first be listed in `stories/decodable.js`,
like `AUTUMN2_QUEST_GPC_IDS`) and run `npm test`, which checks every word, coverage of
the focus list and the guessing odds. Never renumber a level id: they are saved progress.
`QUICK=1 node test-quest.js` skips the slow guessing simulation while editing.

## Saved progress and backups

Everything is saved in the browser's `localStorage` (this browser on this device only).
`backup.js` lets a grown-up save it all to a JSON file and load it back, from the
“Grown-ups: keep progress safe” box at the bottom of the hub, and asks the browser to keep the
data (`navigator.storage.persist`). A backup holds every key starting `y1` plus `readingWords`,
so **name any new saved key `y1Something`** or it won't be backed up. Tests are in `test-year1.js`.

Game module contract: `init<Name>(container, words, onBack)`. The game is registered in
`YEAR1_GAMES` in `main.js`.

## Adding a new term (e.g. Autumn 2)

1. Save the school’s list as `docs/curriculum/year1-<term>.md`, using the same layout as
   `year1-autumn-term-1.md` and noting a set id beside each section heading.
2. Add a new entry to `TERMS` in `phonics/curriculum.js`:
   - `{ id: 'y1-autumn-2', title: 'Year 1 · Autumn 2', doc: 'docs/curriculum/…', sets: [...] }`
   - GPCs: `gpc('grapheme', 'catchphrase', 'emoji')` (add `{ split: true }` for split digraphs
     such as `a-e`). Tracker-style GPCs with no catchphrase use
     `tracker(id, grapheme, exampleWord, emoji)`.
   - Rocket Bay blanks the sound's letters out of the phrase or example word automatically
     (`gapSegments`). Check the gaps are right (the curriculum tests list every prompt). Where
     the letters also appear without making the sound, mark the gaps by hand with
     `{ gaps: '[c]ycle in the [c]ity' }`. Avoid example words that are only the grapheme
     itself (e.g. use *hear* for `ear`), or the prompt is just a gap.
   - Words: `word('word', 'emoji', 'clue sentence with ___ for the gap')`.
   - **Item ids must be unique across all terms.** If a grapheme repeats with a different sound, use
     `grapheme-example` (e.g. `oo-book`, `y-baby`). If a term re-lists an item from an earlier term,
     reuse the earlier item rather than defining it twice: name it as a constant above `TERMS` and put
     the same object in both terms' sets (see `WH`, `A_E`… for Autumn 2). `allItems` counts it once.
   - Picture words that practise one sound: `sounded('word', 'emoji', 'clue', 'gpc-id')`. The
     read-and-write games (Games 7–10) pick their words by this `sound` field.
3. The new sets appear in the selector automatically. If a game should use the new content
   by default, update that game’s `DEFAULTS` list.
4. Update the counts in the curriculum test in `test-year1.js` and run `npm test`.

Optional per item: `audio: '/audio/ay.mp3'` plays a recorded clip instead of speech synthesis.
This is useful for pure phoneme sounds, which browser text-to-speech can’t say reliably.

## Commands

- `npm run dev`: Vite dev server
- `npm run build`: production build to `dist/` (served by `npm start` / Docker, deployed to Cloud Run)
- `npm test`: Year 1, Robot Stories, Torch Quest and Bot Battle test suites (`node test-year1.js && node test-stories.js && node test-quest.js && node test-battle.js`)
- `node test-runner.js`, `node test-bubble.js`: older word-game tests

## Agent skills

`agents/skills/*` holds project skills (game planner, mechanics validator, tester,
a11y, asset creator). `.agent/plan.md` holds the current feature plan.
