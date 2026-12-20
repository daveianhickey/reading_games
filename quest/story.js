// Torch Quest story: one sentence to read after each stage (design doc §8d, the Quest Log).
// Together they tell the quest in order: each world's levels lead up to its boss, and the boss
// sentence says how it was beaten. Rules (checked by test-quest.js):
//   - every word is one he can read: a tricky word from the curriculum, a decodable word, or a
//     name in STORY_NAMES;
//   - 5–12 words, one or two short sentences;
//   - each uses at least one of that stage's own target words (a boss: one of its world's
//     words), so he meets the words he has just practised again, in a sentence.
//   - a check (docs/bot-battle-design.md §7): a spoken question about the sentence and three
//     pictures, the first one right. A picture is an emoji, or robot:<id> / vehicle:<id> from
//     stories/robots.js. No option may be the sentence's own picture (it is hidden for the check).
// To change a sentence, keep those rules and run `npm test`.

// Names, taught by the picture and read aloud on tap like any word.
export const STORY_NAMES = ['Torch', 'Clunk', 'Hook', 'Grabber', 'Drizzle', 'Shade', 'Gusher', 'Darkstorm', 'Scorch', 'Skyjaw'];

export const STORY = {
    // World 1 · Scrap Yard
    '1-1': { emoji: '🤖🔩', text: 'Torch can chop the junk in the Scrap Yard.',
        check: { ask: 'Who can chop the junk?', options: ['robot:torch', 'robot:clunk', 'robot:hook'] } },
    '1-2': { emoji: '💥', text: 'Clunk fell into a pit of junk. Thud!',
        check: { ask: 'Who fell into the junk?', options: ['robot:clunk', 'robot:torch', 'robot:hook'] } },
    '1-3': { emoji: '🚛', text: 'He can push and pull the tank. Honk, honk!',
        check: { ask: 'What can he push and pull?', options: ['vehicle:boiler', 'vehicle:airlift', 'vehicle:torch'] } },
    '1-4': { emoji: '🥪', text: 'We munch lunch with Clunk. Chomp, chomp!',
        check: { ask: 'Who do we have lunch with?', options: ['robot:clunk', 'robot:hook', 'robot:darkstorm'] } },
    '1-5': { emoji: '🦾', text: 'Grabber is on top of the junk. Thump, thump!',
        check: { ask: 'What is Grabber on top of?', options: ['🔩⚙️', '🌳', '🚗'] } },
    '1-boss': { emoji: '🛢️', text: 'Grabber fell with a thud and a clank. Torch did it!',
        check: { ask: 'Who beat Grabber?', options: ['robot:torch', 'robot:clunk', 'robot:hook'] } },
    // World 2 · Rain Rail
    '2-1': { emoji: '🌧️', text: 'It was wet. The rain fell on the rail.',
        check: { ask: 'Where did the rain fall?', options: ['🛤️', '🏠', '🌳'] } },
    '2-2': { emoji: '🔦', text: 'They zip on the rail at night with a light.',
        check: { ask: 'When did they zip on the rail?', options: ['🌙', '☀️', '🌈'] } },
    '2-3': { emoji: '💨', text: 'The moon is high. Zoom, zoom! We are off.',
        check: { ask: 'What is high in the sky?', options: ['🌙', '☀️', '🎈'] } },
    '2-4': { emoji: '🚂', text: 'His train is as slow as a snail.',
        check: { ask: 'What is his train as slow as?', options: ['🐌', '🐆', '🚀'] } },
    '2-5': { emoji: '🌧️', text: 'Drizzle is on the roof. Get the right tool!',
        check: { ask: 'What do we need?', options: ['🔧', '🍰', '🎈'] } },
    '2-boss': { emoji: '🛢️', text: 'Drizzle got oil on his tail. Torch wins!',
        check: { ask: 'Who wins?', options: ['robot:torch', 'robot:clunk', 'robot:hook'] } },
    // World 3 · Dark Park
    '3-1': { emoji: '🌳', text: 'It is dark in the park. What is that star?',
        check: { ask: 'What is that in the dark?', options: ['⭐', '🌞', '🌈'] } },
    '3-2': { emoji: '💨', text: 'Turn the car! We were so fast.',
        check: { ask: 'What do they turn?', options: ['🚗', '🚲', '⛵'] } },
    '3-3': { emoji: '🌲', text: 'Look out! Hook took the torch to the wood.',
        check: { ask: 'Who took the torch?', options: ['robot:hook', 'robot:clunk', 'robot:darkstorm'] } },
    '3-4': { emoji: '⛈️', text: 'A storm will come. Torch can hear the horn.',
        check: { ask: 'What can Torch hear?', options: ['📯', '🔔', '🐶'] } },
    '3-5': { emoji: '🌑', text: 'Shade hid in the dark. Torch got a sharp spark.',
        check: { ask: 'What did Torch get?', options: ['✨', '🍎', '🎈'] } },
    '3-boss': { emoji: '🛢️', text: 'Shade said, "Oh no!" and ran out of the park.',
        check: { ask: 'Where did Shade run out of?', options: ['🏞️', '🏠', '🚢'] } },
    // World 4 · Oil Port
    '4-1': { emoji: '🛢️', text: 'There is a little coin in the oil.',
        check: { ask: 'What is in the oil?', options: ['🪙', '🐟', '🦆'] } },
    '4-2': { emoji: '👧👦', text: 'The children love to hear the gear go clank.',
        check: { ask: 'What goes clank?', options: ['⚙️', '🥁', '🔔'] } },
    '4-3': { emoji: '😮', text: 'Oh no! The people lost their chair.',
        check: { ask: 'What did the people lose?', options: ['🪑', '🎩', '🐶'] } },
    '4-4': { emoji: '👉', text: 'Join up and point at the ship. Is it near?',
        check: { ask: 'What do they point at?', options: ['🚢', '✈️', '🚂'] } },
    '4-5': { emoji: '🪜', text: 'Gusher is up the stairs. Clunk can see him!',
        check: { ask: 'Who can see Gusher?', options: ['robot:clunk', 'robot:torch', 'robot:hook'] } },
    '4-boss': { emoji: '🌀', text: 'Gusher spun in the air and fell in the sea.',
        check: { ask: 'Where did Gusher fall?', options: ['🌊', '🌳', '🏠'] } },
    // World 5 · Storm Tower
    '5-1': { emoji: '🗼', text: 'Your tower has no power. Get the hammer!',
        check: { ask: 'What should you get?', options: ['🔨', '🍌', '🧸'] } },
    '5-2': { emoji: '🤖', text: 'Torch asked for a laser. It should go faster!',
        check: { ask: 'What did Torch ask for?', options: ['🔫', '🍕', '🧦'] } },
    '5-3': { emoji: '🔋', text: 'Could a booster help the house? It would be better!',
        check: { ask: 'What could the booster help?', options: ['🏠', '🌳', '🐶'] } },
    '5-4': { emoji: '🐭', text: 'The mouse wants very pure water.',
        check: { ask: 'What does the mouse want?', options: ['💧', '🧀', '🍰'] } },
    '5-5': { emoji: '⚡', text: 'Darkstorm is in the tower. Torch has the power!',
        check: { ask: 'Who is in the tower?', options: ['robot:darkstorm', 'robot:clunk', 'robot:hook'] } },
    '5-boss': { emoji: '🛢️', text: 'Darkstorm got oil on his wings and fell off the tower.',
        check: { ask: 'Who fell off the tower?', options: ['robot:darkstorm', 'robot:torch', 'robot:clunk'] } },
    // World 6 · Dragon Peak
    '6-1': { emoji: '🏔️', text: 'A snake is at the gate of the cave.',
        check: { ask: 'What is at the gate?', options: ['🐍', '🐸', '🐝'] } },
    '6-2': { emoji: '⏰', text: 'It is time to ride the bike up the slide.',
        check: { ask: 'What do they ride?', options: ['🚲', '🛹', '🐴'] } },
    '6-3': { emoji: '💨', text: 'Torch got a note on a stone. Smoke is near!',
        check: { ask: 'What did Torch get?', options: ['📝', '🍪', '🎁'] } },
    '6-4': { emoji: '🏔️', text: 'Hide! A flame came from the peak. Shake it off!',
        check: { ask: 'What came from the peak?', options: ['🔥', '❄️', '🌈'] } },
    '6-5': { emoji: '🌋', text: 'Be brave, Torch! Scorch is at the top of the peak.',
        check: { ask: 'Who is at the top of the peak?', options: ['🐉', 'robot:clunk', 'robot:hook'] } },
    '6-boss': { emoji: '🏆', text: 'Scorch spoke: "You win!" Torch is the Dragon Peak champ!',
        check: { ask: 'Who is the champ?', options: ['robot:torch', 'robot:clunk', 'robot:hook'] } },
    // World 7 · Fossil Canyon
    '7-1': { emoji: '🦴', text: 'Torch and Clunk dig in the clay all day.',
        check: { ask: 'What do they do in the clay?', options: ['⛏️', '😴', '🏊'] } },
    '7-2': { emoji: '🤔', text: 'A bird sat on a bone. Was it the first one?',
        check: { ask: 'What sat on the bone?', options: ['🐦', '🐱', '🐌'] } },
    '7-3': { emoji: '😋', text: 'Clunk tried a pie and some fries. Yum!',
        check: { ask: 'What did Clunk try?', options: ['🍟', '🍌', '🥕'] } },
    '7-4': { emoji: '🏖️', text: 'Torch had tea on the beach next to the sea.',
        check: { ask: 'What did Torch have?', options: ['🍵', '🍦', '🍉'] } },
    '7-5': { emoji: '❗', text: 'Torch saw a big paw and a claw. Skyjaw is near!',
        check: { ask: 'What did Torch see?', options: ['🐾', '🍎', '⭐'] } },
    '7-boss': { emoji: '🦖', text: 'Skyjaw gave a big yawn and fell in the dirt. Torch wins!',
        check: { ask: 'What did Skyjaw do?', options: ['🥱', '😂', '😭'] } }
};

// The sentence's words in order, with the punctuation kept on each word for display.
export function storyWords(text) {
    return text.split(/\s+/).filter(Boolean);
}

// A word as it is spoken and checked: letters only, lower case ("Thud!" → "thud").
export function bare(word) {
    return word.replace(/[^A-Za-z']/g, '').toLowerCase();
}
