// Torch Quest story: one sentence to read after each stage (design doc §8d, the Quest Log).
// Together they tell the quest in order: each world's levels lead up to its boss, and the boss
// sentence says how it was beaten. Rules (checked by test-quest.js):
//   - every word is one he can read: a tricky word from the curriculum, a decodable word, or a
//     name in STORY_NAMES;
//   - 5–12 words, one or two short sentences;
//   - each uses at least one of that stage's own target words (a boss: one of its world's
//     words), so he meets the words he has just practised again, in a sentence.
// To change a sentence, keep those rules and run `npm test`.

// Names, taught by the picture and read aloud on tap like any word.
export const STORY_NAMES = ['Torch', 'Clunk', 'Hook', 'Grabber', 'Drizzle', 'Shade', 'Gusher', 'Darkstorm', 'Scorch', 'Skyjaw'];

export const STORY = {
    // World 1 · Scrap Yard
    '1-1': { emoji: '🤖🔩', text: 'Torch can chop the junk in the Scrap Yard.' },
    '1-2': { emoji: '💥', text: 'Clunk fell into a pit of junk. Thud!' },
    '1-3': { emoji: '🚛', text: 'He can push and pull the tank. Honk, honk!' },
    '1-4': { emoji: '🥪', text: 'We munch lunch with Clunk. Chomp, chomp!' },
    '1-5': { emoji: '🦾', text: 'Grabber is on top of the junk. Thump, thump!' },
    '1-boss': { emoji: '🛢️', text: 'Grabber fell with a thud and a clank. Torch did it!' },
    // World 2 · Rain Rail
    '2-1': { emoji: '🌧️', text: 'It was wet. The rain fell on the rail.' },
    '2-2': { emoji: '🔦', text: 'They zip on the rail at night with a light.' },
    '2-3': { emoji: '🌙', text: 'The moon is high. Zoom, zoom! We are off.' },
    '2-4': { emoji: '🐌', text: 'His train is as slow as a snail.' },
    '2-5': { emoji: '🔧', text: 'Drizzle is on the roof. Get the right tool!' },
    '2-boss': { emoji: '🛢️', text: 'Drizzle got oil on his tail. Torch wins!' },
    // World 3 · Dark Park
    '3-1': { emoji: '⭐', text: 'It is dark in the park. What is that star?' },
    '3-2': { emoji: '🚗', text: 'Turn the car! We were so fast.' },
    '3-3': { emoji: '🪝', text: 'Look out! Hook took the torch to the wood.' },
    '3-4': { emoji: '⛈️', text: 'A storm will come. Torch can hear the horn.' },
    '3-5': { emoji: '✨', text: 'Shade hid in the dark. Torch got a sharp spark.' },
    '3-boss': { emoji: '🛢️', text: 'Shade said, "Oh no!" and ran out of the park.' },
    // World 4 · Oil Port
    '4-1': { emoji: '🪙', text: 'There is a little coin in the oil.' },
    '4-2': { emoji: '⚙️', text: 'The children love to hear the gear go clank.' },
    '4-3': { emoji: '🪑', text: 'Oh no! The people lost their chair.' },
    '4-4': { emoji: '🚢', text: 'Join up and point at the ship. Is it near?' },
    '4-5': { emoji: '🪜', text: 'Gusher is up the stairs. Clunk can see him!' },
    '4-boss': { emoji: '🌊', text: 'Gusher spun in the air and fell in the sea.' },
    // World 5 · Storm Tower
    '5-1': { emoji: '🔨', text: 'Your tower has no power. Get the hammer!' },
    '5-2': { emoji: '🔫', text: 'Torch asked for a laser. It should go faster!' },
    '5-3': { emoji: '🏠', text: 'Could a booster help the house? It would be better!' },
    '5-4': { emoji: '🐭', text: 'The mouse wants very pure water.' },
    '5-5': { emoji: '⚡', text: 'Darkstorm is in the tower. Torch has the power!' },
    '5-boss': { emoji: '🛢️', text: 'Darkstorm got oil on his wings and fell off the tower.' },
    // World 6 · Dragon Peak
    '6-1': { emoji: '🐍', text: 'A snake is at the gate of the cave.' },
    '6-2': { emoji: '🚲', text: 'It is time to ride the bike up the slide.' },
    '6-3': { emoji: '💨', text: 'Torch got a note on a stone. Smoke is near!' },
    '6-4': { emoji: '🔥', text: 'Hide! A flame came from the peak. Shake it off!' },
    '6-5': { emoji: '🌋', text: 'Be brave, Torch! Scorch is at the top of the peak.' },
    '6-boss': { emoji: '🏆', text: 'Scorch spoke: "You win!" Torch is the Dragon Peak champ!' },
    // World 7 · Fossil Canyon
    '7-1': { emoji: '🦴', text: 'Torch and Clunk dig in the clay all day.' },
    '7-2': { emoji: '🐦', text: 'A bird sat on a bone. Was it the first one?' },
    '7-3': { emoji: '🥧', text: 'Clunk tried a pie and some fries. Yum!' },
    '7-4': { emoji: '🏖️', text: 'Torch had tea on the beach next to the sea.' },
    '7-5': { emoji: '🐾', text: 'Torch saw a big paw and a claw. Skyjaw is near!' },
    '7-boss': { emoji: '🦖', text: 'Skyjaw gave a big yawn and fell in the dirt. Torch wins!' }
};

// The sentence's words in order, with the punctuation kept on each word for display.
export function storyWords(text) {
    return text.split(/\s+/).filter(Boolean);
}

// A word as it is spoken and checked: letters only, lower case ("Thud!" → "thud").
export function bare(word) {
    return word.replace(/[^A-Za-z']/g, '').toLowerCase();
}
