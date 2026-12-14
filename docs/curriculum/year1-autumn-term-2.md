# Year 1 Phonics – Autumn Term 2

Source: the school's new list of sounds to learn (given by the parent, December 2026).
The runtime copy of this content lives in `phonics/curriculum.js`
(term id `y1-autumn-2`). Keep the two in sync — see “Adding a new term” in `CLAUDE.md`.

## Sounds — set id `y1a2-sounds`

Twelve of the fourteen sounds were already on the Autumn 1 sheet. They are **re-listed, not
defined twice**: the Autumn 2 set holds the same items (same ids, same progress). Where the new
sheet words a catchphrase differently, the app now uses the new wording (marked *new wording*).
Two sounds are new: **y** (as in *baby*) and **al** (as in *walk*).

| Grapheme | Mnemonic / Catchphrase | Item id | Notes |
| --- | --- | --- | --- |
| **wh** | whip with the whisk | `wh` | *new wording* (was “whip with a whisk”) |
| **ph** | photo on the phone | `ph` | *new wording* (was “photo on a phone”) |
| **ew** | the crew flew | `ew` | |
| **oe** | tiptoe past the doe | `oe` | |
| **au** | pause the launch | `au` | |
| **ey** | use money to buy honey | `ey` | |
| **a-e** | cake by the lake | `a-e` | |
| **e-e** | the athlete competes | `e-e` | *new wording* (was “the athletes compete”) |
| **i-e** | time to shine | `i-e` | |
| **o-e** | note in the envelope | `o-e` | *new wording* (was “note in an envelope”) |
| **u-e** | tune on a flute | `u-e` | |
| **c** | cycle through the city | `c` | soft c; *new wording* (was “cycle in the city”). Gaps marked by hand: `[c]ycle through the [c]ity` |
| **y** | a lovely baby | `y-baby` | **new**. *y* saying /ee/ at the end of a word. The id is `y-baby` because *y* also says /igh/ (*my*) |
| **al** | walk along the wall | `al` | **new**. Gaps marked by hand: `w[al]k along the w[al]l` (the *al* in *along* is not this sound) |

## Picture words

These are **not from the school**: they are decodable example words, chosen for the app so the
read-and-write games have something to read and to picture. Each one practises one sound (its
`sound` field) and uses only sounds taught by Autumn 2. They are not tricky words: the Robot
Stories word checker still sounds them out.

### Magic e words — set id `y1a2-magic-e` (Dragon Hatch)

| Sound | Words |
| --- | --- |
| a-e | cake 🎂, snake 🐍, plane ✈️, wave 🌊, grapes 🍇, game 🕹️ |
| e-e | athlete 🏃, trapeze 🎪, centipede 🐛 |
| i-e | kite 🪁, bike 🚲, slide 🛝, smile 😁, five 🖐️, crocodile 🐊 |
| o-e | bone 🦴, rope 🪢, rose 🌹, globe 🌍, cone 🍦, note 📝 |
| u-e | flute 🪈, cube 🧊, tune 🎵, tube 🧪 |

### wh ph ew oe au ey words — set id `y1a2-norse` (Bifrost Bridge)

| Sound | Words |
| --- | --- |
| wh | whale 🐋, wheel 🛞, whisk 🥣 |
| ph | phone 📱, photo 📷, dolphin 🐬, trophy 🏆, graph 📈 |
| ew | stew 🍲, screw 🔩, newt 🦎, jewel 💎, news 📰 |
| oe | toe 🦶, doe 🦌, tiptoe 🩰 |
| au | launch 🚀, sauce 🥫, astronaut 🧑‍🚀 |
| ey | key 🔑, monkey 🐒, donkey 🫏, money 💰, honey 🍯, turkey 🦃 |

### c y al words — set id `y1a2-soft-c-y-al` (Bot Lab)

| Sound | Words |
| --- | --- |
| c (soft) | city 🏙️, rice 🍚, mice 🐁, pencil ✏️, circle ⭕, face 🙂, princess 👸 |
| y (baby) | baby 👶, puppy 🐶, bunny 🐰, teddy 🧸, pony 🐴, lolly 🍭, fairy 🧚 |
| al | walk 🚶, talk 🗣️, chalk 🖍️, stalk 🌱, wall 🧱 |

## Where it is practised

| Where | Sounds |
| --- | --- |
| Game 7 **Dragon Hatch** (`games/year1/dragon-hatch.js`) | a-e, e-e, i-e, o-e, u-e |
| Game 8 **Bifrost Bridge** (`games/year1/bifrost-bridge.js`) | wh, ph, ew, oe, au, ey |
| Game 9 **Bot Lab** (`games/year1/bot-lab.js`) | c, y, al |
| **Torch Quest World 6, Dragon Peak** (`quest/content.js`) | a-e, i-e, o-e, through 30 decodable words (`AUTUMN2_QUEST_GPC_IDS` in `stories/decodable.js`) |
| Rocket Bay, Orbit Defender and the other GPC games | every sound, when chosen on the “What shall we practise?” screen |
