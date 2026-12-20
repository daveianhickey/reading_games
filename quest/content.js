// Torch Quest content: worlds → levels → items. See docs/torch-quest-design.md §8.
// Tricky words reuse curriculum item ids (w-the). Each focus GPC is practised through
// a few decodable words that carry it (ch:chop). Level ids are saved progress: never
// renumber a level that has shipped.
import { findItem } from '../phonics/curriculum.js';
import { CLUES } from './clues.js';

const tricky = w => {
    const item = findItem(`w-${w.toLowerCase()}`);
    return { id: item.id, word: item.word, kind: 'tricky', clue: item.clue, emoji: item.emoji };
};
// Sound words get their Gold sentence from quest/clues.js (not: look-alikes that would also fit).
const sound = (gpc, w) => {
    const [emoji, clue, not] = CLUES[w] || [];
    return { id: `${gpc}:${w}`, word: w, kind: 'gpc', gpc, ...(clue ? { clue, emoji } : {}), ...(not ? { not } : {}) };
};

// level(id, needStars, tricky words, { gpc: [decodable words] })
// needStars: stars needed in this world before the level opens.
function level(id, needStars, words, sounds = {}) {
    const items = [...words.map(tricky), ...Object.entries(sounds).flatMap(([gpc, ws]) => ws.map(w => sound(gpc, w)))];
    return { id, name: `Level ${id.split('-')[1]}`, needStars, items, gpcs: Object.keys(sounds) };
}

// The skill ladder: each world asks a little more of his reading (design §8a).
//   plates      plates per gate (more plates, less lucky guessing)
//   minTier     every gate is at least this hard (1 = look-alike plates even for new words)
//   checkpoint  mid-level flag (parent: "mid-level in the early worlds, full level later")
//   obstacles   what the runner puts between gates: one new thing per world, earlier ones kept
//               (gapW hole widths, tall double boxes, crates box share, combos hole-then-box,
//               ledges raised ground)
//   boss        boss stage: gates, seconds per gate, and what opens its door
export const WORLDS = [
    {
        id: 'w1', name: 'Scrap Yard', emoji: '🔩', theme: 'scrap',
        plates: 3, minTier: 0, checkpoint: true,
        obstacles: { gapW: [30, 30], tall: 0 },
        levels: [
            level('1-1', 0, ['the', 'to', 'go'], { ch: ['chop', 'chip', 'rich', 'much'] }),
            level('1-2', 1, ['into', 'of', 'put'], { th: ['this', 'that', 'thud', 'moth'] }),
            level('1-3', 3, ['pull', 'push', 'he'], { nk: ['tank', 'honk', 'clank', 'wink'] }),
            level('1-4', 5, ['we', 'me', 'be'], { ch: ['chomp', 'munch', 'lunch'], th: ['thin', 'with'] }),
            level('1-5', 7, [], { nk: ['think', 'bunk', 'drink'], th: ['bath', 'thump'], ch: ['chest'] })
        ],
        boss: { name: 'Grabber', gates: 10, seconds: 12, needStars: 10, needBlocks: { tier: 1, count: 6 } }
    },
    {
        id: 'w2', name: 'Rain Rail', emoji: '🌧️', theme: 'rain',
        plates: 3, minTier: 0, checkpoint: true,
        obstacles: { gapW: [30, 38], tall: 0 },                             // new: wider holes
        levels: [
            level('2-1', 0, ['was', 'her', 'my'], { ai: ['rain', 'tail', 'wait', 'paint'] }),
            level('2-2', 1, ['you', 'they', 'all'], { igh: ['night', 'light', 'high', 'might'] }),
            level('2-3', 3, ['are', 'ball', 'tall'], { 'oo-spoon': ['zoom', 'moon', 'cool', 'boom'] }),
            level('2-4', 5, ['his', 'buses'], { ai: ['chain', 'rail', 'train', 'snail'] }),
            level('2-5', 7, [], { igh: ['bright', 'fight', 'right'], 'oo-spoon': ['roof', 'tool', 'food'] })
        ],
        boss: { name: 'Drizzle', gates: 10, seconds: 11, needStars: 10, needBlocks: { tier: 1, count: 10 } }
    },
    {
        id: 'w3', name: 'Dark Park', emoji: '🌙', theme: 'park',
        plates: 4, minTier: 1, checkpoint: false,
        obstacles: { gapW: [32, 40], tall: 0.25, crates: 0.5 },              // new: more boxes
        levels: [
            level('3-1', 0, ['when', 'what', 'said'], { ar: ['car', 'star', 'dark', 'park'] }),
            level('3-2', 1, ['so', 'have', 'were'], { ur: ['turn', 'burn', 'hurt', 'surf'] }),
            level('3-3', 3, ['out', 'like'], { 'oo-book': ['look', 'hook', 'took', 'good', 'wood'] }),
            level('3-4', 5, ['some', 'come'], { or: ['storm', 'torch', 'horn', 'fork', 'sort'] }),
            level('3-5', 7, [], { ar: ['spark', 'sharp'], ur: ['curl', 'church'], 'oo-book': ['foot', 'cook'] })
        ],
        boss: { name: 'Shade', gates: 10, seconds: 10, needStars: 10, needBlocks: { tier: 2, count: 4 } }
    },
    {
        id: 'w4', name: 'Oil Port', emoji: '⚓', theme: 'port',
        plates: 4, minTier: 1, checkpoint: false,
        obstacles: { gapW: [34, 42], tall: 0.3, crates: 0.5, combos: 0.35 },  // new: hole then box
        levels: [
            level('4-1', 0, ['there', 'little', 'one'], { oi: ['oil', 'coin', 'foil', 'boil'] }),
            level('4-2', 1, ['do', 'children', 'love'], { ear: ['gear', 'near', 'hear', 'clear'] }),
            level('4-3', 3, ['oh', 'their', 'people'], { air: ['air', 'chair', 'fair', 'pair'] }),
            level('4-4', 5, [], { oi: ['join', 'point', 'soil'], ear: ['fear', 'year', 'dear'] }),
            level('4-5', 7, [], { air: ['hair', 'stairs', 'chair'], oi: ['coin', 'point'], ear: ['gear', 'clear'] })
        ],
        boss: { name: 'Gusher', gates: 10, seconds: 9, needStars: 10, needBlocks: { tier: 2, count: 8 } }
    },
    {
        id: 'w5', name: 'Storm Tower', emoji: '⚡', theme: 'storm',
        plates: 4, minTier: 1, checkpoint: false,
        obstacles: { gapW: [36, 44], tall: 0.35, crates: 0.5, combos: 0.35, ledges: 0.3 }, // new: raised ground
        levels: [
            level('5-1', 0, ['Mr', 'Mrs', 'your'], { er: ['tower', 'power', 'under', 'hammer'] }),
            level('5-2', 1, ['ask', 'asked', 'should'], { ure: ['pure', 'cure'], er: ['faster', 'laser'] }),
            level('5-3', 3, ['would', 'could', 'house'], { er: ['booster', 'letter', 'better', 'summer'] }),
            level('5-4', 5, ['mouse', 'water', 'want', 'very'], { ure: ['pure', 'cure'] }),
            level('5-5', 7, [], { er: ['corner', 'power', 'tower'], ure: ['cure', 'pure'] })
        ],
        boss: { name: 'Darkstorm', gates: 12, seconds: 9, needStars: 10, needBlocks: { tier: 3, count: 4 } }
    },
    {
        // World 6 (Autumn 2 list): the magic e sounds a-e, i-e, o-e. The most intricate world: three new
        // things on the course at once (springs to a sky path, lava chasms with a bobbing stone,
        // stompable drones) and a boss with three phases. Design §8c.
        id: 'w6', name: 'Dragon Peak', emoji: '🌋', theme: 'peak',
        plates: 4, minTier: 1, checkpoint: false,
        intro: 'New on Dragon Peak: 🟦 spring pads to a sky path, 🪨 floating stones over lava, and 🛸 drones you can stomp for bolts!',
        obstacles: { gapW: [36, 46], tall: 0.35, crates: 0.5, combos: 0.35, ledges: 0.3, springs: 0.18, chasms: 0.16, drones: 0.45 },
        levels: [
            level('6-1', 0, [], { 'a-e': ['game', 'gate', 'cave', 'snake', 'plane'] }),
            level('6-2', 1, [], { 'i-e': ['kite', 'bike', 'time', 'slide', 'smile', 'five'] }),
            level('6-3', 3, [], { 'o-e': ['bone', 'rope', 'note', 'stone', 'joke', 'smoke'] }),
            level('6-4', 5, [], { 'a-e': ['flame', 'skate', 'shake'], 'i-e': ['ride', 'hide', 'prize'] }),
            level('6-5', 7, [], { 'a-e': ['brave', 'tape'], 'i-e': ['shine', 'dive'], 'o-e': ['broke', 'spoke', 'globe'] })
        ],
        boss: { name: 'Scorch', look: 'dragon', drops: 'fireballs', phases: 3, gates: 12, seconds: 9, needStars: 10, needBlocks: { tier: 3, count: 5 } }
    },
    {
        // World 7 (Dec 2026 gap sheet): the Autumn 1 Phase 5 sounds ay, ir, ie, ea, aw. A dinosaur
        // dig at sunset: everything from World 6, plus rolling boulders that roll at him once he is
        // close (jump them; a bump smashes the boulder and spills bolts). Boss: Skyjaw, a
        // pterodactyl-bot that drops rocks, three phases. Design §8d.
        id: 'w7', name: 'Fossil Canyon', emoji: '🦖', theme: 'fossil',
        plates: 4, minTier: 1, checkpoint: false,
        intro: 'New in Fossil Canyon: 🪨 boulders that roll at you. Jump them!',
        obstacles: { gapW: [36, 46], tall: 0.35, crates: 0.5, combos: 0.35, ledges: 0.3, springs: 0.16, chasms: 0.14, drones: 0.35, boulders: 0.5 },
        levels: [
            level('7-1', 0, [], { ay: ['day', 'play', 'stay', 'tray', 'spray', 'clay'] }),
            level('7-2', 1, [], { ir: ['bird', 'girl', 'shirt', 'first', 'third', 'skirt'] }),
            level('7-3', 3, [], { ie: ['pie', 'tie', 'cried', 'fries', 'flies', 'tried'] }),
            level('7-4', 5, [], { ea: ['tea', 'sea', 'leaf', 'seat', 'beach', 'dream'] }),
            level('7-5', 7, [], { aw: ['saw', 'paw', 'claw', 'yawn', 'straw', 'draw'], ay: ['way'], ir: ['dirt'] })
        ],
        boss: { name: 'Skyjaw', look: 'ptero', drops: 'rocks', phases: 3, gates: 12, seconds: 9, needStars: 10, needBlocks: { tier: 3, count: 5 } }
    }
];

// Every stage in play order. A boss stage tests the whole world's items.
export const LEVELS = WORLDS.flatMap((w, wi) => [
    ...w.levels.map(l => ({ ...l, world: w, worldIndex: wi, boss: false, gates: 8 })),
    {
        id: `${wi + 1}-boss`, name: w.boss.name, world: w, worldIndex: wi, boss: true,
        gates: w.boss.gates, needStars: w.boss.needStars, gpcs: [],
        items: dedupe(w.levels.flatMap(l => l.items))
    }
]);

function dedupe(items) {
    const seen = new Set();
    return items.filter(i => !seen.has(i.id) && seen.add(i.id));
}

// Every item once (a word can be reviewed in more than one level of a world).
export const ALL_ITEMS = dedupe(LEVELS.flatMap(l => l.items));

export function worldItems(worldIndex) {
    return dedupe(LEVELS.filter(l => l.worldIndex === worldIndex).flatMap(l => l.items));
}

// Words that sound the same. A hear-it gate never shows one as a wrong plate, because
// he cannot tell them apart by ear. A read-it gate (sentence) may: that is the skill.
export const HOMOPHONES = [
    ['to', 'too', 'two'], ['there', 'their'], ['one', 'won'], ['some', 'sum'], ['be', 'bee'],
    ['we', 'wee'], ['so', 'sew'], ['oh', 'owe'], ['hear', 'here'], ['for', 'four'], ['right', 'write'],
    ['tail', 'tale'], ['night', 'knight'], ['pair', 'pear'], ['fair', 'fare'], ['hair', 'hare'],
    ['sight', 'site'], ['would', 'wood'], ['your', 'yore'], ['dear', 'deer'], ['main', 'mane'],
    ['rain', 'rein'], ['wait', 'weight'], ['might', 'mite'], ['made', 'maid'], ['road', 'rode'],
    // World 6
    ['plane', 'plain'], ['time', 'thyme'], ['gate', 'gait'], ['rose', 'rows'], ['nose', 'knows'], ['prize', 'pries'], ['hide', 'hied'],
    // World 7
    ['tea', 'tee'], ['sea', 'see'], ['saw', 'sore', 'soar'], ['paw', 'pour', 'pore', 'poor'], ['draw', 'drawer'],
    ['beach', 'beech'], ['pie', 'pi'], ['tray', 'trey'], ['tie', 'thai'], ['way', 'weigh', 'whey']
];
// Words that only differ by a close vowel (oo vs u / a / o / oa), which the browser voice
// blurs: "tool" and "tall", "pool" and "pull" sound alike (parent's report). A hear-it gate
// never puts them together; look-only gates (the Gold sentence) may, because there the letters
// are the test. Their words are also spoken a little slower, to stretch the vowel.
export const NEAR_SOUNDS = [
    ['tool', 'tall'], ['cool', 'call'], ['fool', 'fall', 'full'], ['pool', 'pull'],
    ['soon', 'sun'], ['boot', 'but', 'boat'], ['boots', 'boats'], ['hoot', 'hut', 'hot'],
    ['moon', 'moan'], ['moose', 'mouse'], ['room', 'rum'], ['loop', 'lap']
];
const NEAR_WORDS = new Set(NEAR_SOUNDS.flat());
export function soundsClose(a, b) {
    const x = a.toLowerCase(), y = b.toLowerCase();
    return soundsSame(x, y) || NEAR_SOUNDS.some(g => g.includes(x) && g.includes(y));
}
// Speech rate for a word: slower for words with a near-sound partner.
export function speechRate(word) {
    return NEAR_WORDS.has(word.toLowerCase()) ? 0.62 : 0.85;
}

export function soundsSame(a, b) {
    const x = a.toLowerCase(), y = b.toLowerCase();
    return x === y || HOMOPHONES.some(g => g.includes(x) && g.includes(y));
}

// Wrong-plate words (older list; the main bank is WORD_BANK in quest/wordbank.js). Never targets,
// never scored, not from the school's lists. Same rules as the bank: see that file's header.
export const DISTRACTOR_WORDS = [
    'they', 'then', 'them', 'ten', 'top', 'got', 'no', 'dog', 'on', 'in', 'it', 'tin', 'not',
    'off', 'if', 'pat', 'but', 'pot', 'pit', 'pill', 'bull', 'full', 'bush', 'rush', 'posh',
    'bed', 'hen', 'shop', 'ship', 'chap', 'chin', 'such', 'rash', 'than', 'path', 'mash', 'moss',
    'shut', 'hat', 'hut', 'bank', 'hunk', 'clunk', 'clink', 'plank', 'wing', 'sink', 'link', 'tack',
    'tang', 'mush',
    // Worlds 2–5
    'saw', 'wag', 'wash', 'hers', 'try', 'yes', 'yell', 'bell', 'fall', 'hall', 'tell', 'wall', 'call',
    'ill', 'him', 'is', 'has', 'bus', 'bun', 'whip', 'sad', 'sit', 'sip', 'see', 'hive', 'wet', 'our',
    'lake', 'lick', 'sun', 'cone', 'came', 'home', 'three', 'tree', 'lit', 'lift', 'owe', 'dot', 'dove',
    'lot', 'ho', 'peep', 'pole', 'sour', 'yours', 'asks', 'shed', 'hold', 'hose', 'horse', 'moose',
    'winter', 'went', 'vet', 'ferry', 'berry', 'rail', 'ran', 'tin', 'tight', 'sigh', 'fight', 'nigh',
    'boot', 'cool', 'room', 'loom', 'bar', 'jar', 'tar', 'burp', 'turf', 'lock', 'hock', 'fort', 'form',
    'cord', 'coil', 'join', 'fool', 'gear', 'near', 'chain', 'fail', 'pain', 'fern', 'term', 'tow', 'cut'
];
