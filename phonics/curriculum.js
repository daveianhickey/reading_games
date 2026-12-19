// Year 1 phonics content. Human-readable source: docs/curriculum/*.md
// To add a term: add a markdown file in docs/curriculum and a new entry in TERMS (see CLAUDE.md).
//
// Item fields:
//   id       unique across ALL terms (used for selection + progress storage)
//   kind     'gpc' (a grapheme) or 'word'
//   grapheme (gpc)  text shown on tiles, e.g. 'ay', 'a-e'
//   word     (word) the word itself
//   phrase   school mnemonic / catchphrase (spoken + shown as the dual-coding prompt)
//   example  example word (spoken when there is no phrase)
//   emoji    picture for dual coding
//   clue     (word) sentence with ___ for the gap, shown as a reading clue
//   gaps     (gpc) optional: the phrase/example with [ ] round the letters that make the sound,
//            e.g. '[c]ycle in the [c]ity'. Only needed when automatic gap-finding gets it wrong.
//   say      optional override for what speech synthesis says
//   audio    optional path to a recorded clip (played instead of speech synthesis)
//   sound    (word) optional: the id of the GPC this picture word practises (e.g. 'a-e' for cake).
//            Words with a sound are decodable example words for the read-and-write games
//            (Dragon Hatch, Bifrost Bridge, Bot Lab), not tricky words.

const gpc = (grapheme, phrase, emoji, extra = {}) => ({ id: grapheme, kind: 'gpc', grapheme, phrase, emoji, ...extra });
const tracker = (id, grapheme, example, emoji) => ({ id, kind: 'gpc', grapheme, example, emoji });
const word = (w, emoji, clue, extra = {}) => ({ id: `w-${w.toLowerCase()}`, kind: 'word', word: w, emoji, clue, ...extra });
// A picture word that practises one sound (gpc id), e.g. sounded('cake', '🎂', 'a birthday ___', 'a-e').
const sounded = (w, emoji, clue, sound) => word(w, emoji, clue, { sound });

// Phase 5 sounds that the school lists in more than one term. Each is defined once and re-listed
// (the same object) by every term that has it. Catchphrases follow the newest school sheet (Autumn 2).
const WH = gpc('wh', 'whip with the whisk', '🥣');
const PH = gpc('ph', 'photo on the phone', '📱');
const EW = gpc('ew', 'the crew flew', '✈️');
const OE = gpc('oe', 'tiptoe past the doe', '🩰');
const AU = gpc('au', 'pause the launch', '🚀');
const EY = gpc('ey', 'use money to buy honey', '🍯');
const A_E = gpc('a-e', 'cake by the lake', '🎂', { split: true });
const E_E = gpc('e-e', 'the athlete competes', '🏃', { split: true });
const I_E = gpc('i-e', 'time to shine', '✨', { split: true });
const O_E = gpc('o-e', 'note in the envelope', '✉️', { split: true });
const U_E = gpc('u-e', 'tune on a flute', '🎵', { split: true });
const SOFT_C = gpc('c', 'cycle through the city', '🚲', { gaps: '[c]ycle through the [c]ity' });

export const TERMS = [
    {
        id: 'y1-autumn-1',
        title: 'Year 1 · Autumn 1',
        doc: 'docs/curriculum/year1-autumn-term-1.md',
        sets: [
            {
                id: 'y1a1-revised',
                title: 'Revised sounds',
                subtitle: 'Phase 5 sounds',
                items: [
                    gpc('ay', 'play all day', '🎮'),
                    gpc('ou', 'proud cloud', '☁️'),
                    gpc('ie', 'pie on my tie', '🥧'),
                    gpc('ea', 'each have a treat', '🍬'),
                    gpc('oy', 'the boy cries ahoy', '⛵'),
                    gpc('ir', 'a quirky shirt', '👕'),
                    gpc('ue', 'true the sky is blue', '🌤️'),
                    gpc('aw', 'fawn on the lawn', '🦌'),
                    WH,
                    PH,
                    EW,
                    OE,
                    AU,
                    EY,
                    A_E
                ]
            },
            {
                id: 'y1a1-new',
                title: 'New sounds',
                subtitle: 'Split digraphs & soft c',
                items: [
                    E_E,
                    I_E,
                    O_E,
                    U_E,
                    SOFT_C
                ]
            },
            {
                id: 'phase23',
                title: 'Phase 2 & 3 sounds',
                subtitle: 'Tracker review',
                items: [
                    tracker('ck', 'ck', 'duck', '🦆'),
                    tracker('qu', 'qu', 'queen', '👑'),
                    tracker('ch', 'ch', 'chip', '🍟'),
                    tracker('th', 'th', 'thumb', '👍'),
                    tracker('ng', 'ng', 'ring', '💍'),
                    tracker('nk', 'nk', 'wink', '😉'),
                    tracker('ai', 'ai', 'rain', '🌧️'),
                    tracker('igh', 'igh', 'night', '🌙'),
                    tracker('oa', 'oa', 'goat', '🐐'),
                    tracker('oo-spoon', 'oo', 'spoon', '🥄'),
                    tracker('ar', 'ar', 'car', '🚗'),
                    tracker('ur', 'ur', 'turtle', '🐢'),
                    tracker('oo-book', 'oo', 'book', '📖'),
                    tracker('or', 'or', 'fork', '🍴'),
                    tracker('ow-growl', 'ow', 'cow', '🐄'),
                    tracker('oi', 'oi', 'coin', '🪙'),
                    tracker('ear', 'ear', 'hear', '👂'),
                    tracker('air', 'air', 'hair', '💇'),
                    tracker('ure', 'ure', 'cure', '🩹'),
                    tracker('er', 'er', 'hammer', '🔨'),
                    tracker('ow-snow', 'ow', 'snow', '❄️')
                ]
            },
            {
                // App picture words (not from school) for the read-and-write game Dino Dig (Game 10).
                id: 'y1a1-pictures',
                title: 'Phase 5 picture words',
                subtitle: 'ay, ou, ie, ea, oy, ir, ue, aw words',
                items: [
                    sounded('hay', '🌾', 'the horse eats ___', 'ay'),
                    sounded('day', '🌞', 'a hot sunny ___', 'ay'),
                    sounded('spray', '💦', '___ the plants with water', 'ay'),
                    sounded('clay', '🏺', 'make a pot with ___', 'ay'),
                    sounded('cloud', '☁️', 'a rain ___', 'ou'),
                    sounded('mouth', '👄', 'open your ___', 'ou'),
                    sounded('couch', '🛋️', 'sit on the ___', 'ou'),
                    sounded('shout', '📢', 'do not ___ in class', 'ou'),
                    sounded('trousers', '👖', 'a pair of ___', 'ou'),
                    sounded('pie', '🥧', 'a hot apple ___', 'ie'),
                    sounded('tie', '👔', 'Dad has a red ___', 'ie'),
                    sounded('fries', '🍟', 'fish and ___', 'ie'),
                    sounded('flies', '🪰', 'the frog eats ___', 'ie'),
                    sounded('cries', '😢', 'the baby ___', 'ie'),
                    sounded('tea', '🍵', 'a cup of ___', 'ea'),
                    sounded('leaf', '🍃', 'a ___ falls off the tree', 'ea'),
                    sounded('seal', '🦭', 'a ___ swims in the sea', 'ea'),
                    sounded('peach', '🍑', 'a soft, sweet ___', 'ea'),
                    sounded('beach', '🏖️', 'dig in the sand on the ___', 'ea'),
                    sounded('bean', '🫘', 'a big bag of ___s', 'ea'),
                    sounded('boy', '👦', 'a girl and a ___', 'oy'),
                    sounded('toy', '🪀', 'play with a ___', 'oy'),
                    sounded('cowboy', '🤠', 'the ___ rides a horse', 'oy'),
                    sounded('oyster', '🦪', 'a pearl in an ___', 'oy'),
                    sounded('bird', '🐦', 'a ___ in a nest', 'ir'),
                    sounded('shirt', '🎽', 'put on your ___', 'ir'),
                    sounded('skirt', '👗', 'a long blue ___', 'ir'),
                    sounded('first', '🥇', 'the winner came ___', 'ir'),
                    sounded('third', '🥉', 'I came ___ in the race', 'ir'),
                    sounded('blue', '🔵', 'the sky is ___', 'ue'),
                    sounded('clue', '🔍', 'find the ___', 'ue'),
                    sounded('statue', '🗽', 'a big stone ___', 'ue'),
                    sounded('rescue', '🛟', 'help, ___ me!', 'ue'),
                    sounded('true', '✅', 'is it ___?', 'ue'),
                    sounded('paw', '🐾', 'the dog has a sore ___', 'aw'),
                    sounded('saw', '🪚', 'cut the wood with a ___', 'aw'),
                    sounded('straw', '🥤', 'drink with a ___', 'aw'),
                    sounded('yawn', '🥱', 'a big sleepy ___', 'aw'),
                    sounded('prawn', '🦐', 'a pink ___', 'aw'),
                    sounded('hawk', '🦅', 'a ___ flies high', 'aw')
                ]
            },
            {
                id: 'y1a1-hrsw',
                title: 'Tricky words to read',
                subtitle: 'Harder to read & spell',
                items: [
                    word('house', '🏠', 'a ___ with a red door'),
                    word('mouse', '🐭', 'a little grey ___'),
                    word('water', '💧', 'a drink of ___'),
                    word('want', '🎂', 'I ___ a cake'),
                    word('very', '🐘', 'a ___ big elephant')
                ]
            },
            {
                id: 'y1a1-spelling',
                title: 'Tricky words to spell',
                subtitle: 'Independent writing',
                items: [
                    word('the', '🐱', '___ cat sat down'),
                    word('to', '🏫', 'go ___ school'),
                    word('no', '🙅', 'yes or ___'),
                    word('go', '🏁', 'ready, steady, ___!'),
                    word('put', '🧥', '___ on your coat'),
                    word('into', '🏊', 'jump ___ the pool'),
                    word('of', '☕', 'a cup ___ tea'),
                    word('pull', '🚪', 'push and ___'),
                    word('is', '☀️', 'it ___ hot'),
                    word('as', '🏎️', 'as fast ___ a car')
                ]
            }
        ]
    },
    {
        id: 'y1-autumn-2',
        title: 'Year 1 · Autumn 2',
        doc: 'docs/curriculum/year1-autumn-term-2.md',
        sets: [
            {
                id: 'y1a2-sounds',
                title: 'Autumn 2 sounds',
                subtitle: 'Phase 5 sounds, with y and al new',
                items: [
                    WH, PH, EW, OE, AU, EY, A_E, E_E, I_E, O_E, U_E, SOFT_C,
                    gpc('y', 'a lovely baby', '👶', { id: 'y-baby' }),
                    gpc('al', 'walk along the wall', '🚶', { gaps: 'w[al]k along the w[al]l' })
                ]
            },
            {
                id: 'y1a2-magic-e',
                title: 'Magic e words',
                subtitle: 'a-e, e-e, i-e, o-e, u-e picture words',
                items: [
                    sounded('cake', '🎂', 'a birthday ___', 'a-e'),
                    sounded('snake', '🐍', 'a long green ___', 'a-e'),
                    sounded('plane', '✈️', 'fly in a ___', 'a-e'),
                    sounded('wave', '🌊', 'surf on a ___', 'a-e'),
                    sounded('grapes', '🍇', 'a bunch of ___', 'a-e'),
                    sounded('game', '🕹️', 'play a ___', 'a-e'),
                    sounded('athlete', '🏃', 'the ___ runs fast', 'e-e'),
                    sounded('trapeze', '🎪', 'swing on the ___', 'e-e'),
                    sounded('centipede', '🐛', 'a ___ has lots of legs', 'e-e'),
                    sounded('kite', '🪁', 'fly a ___', 'i-e'),
                    sounded('bike', '🚲', 'ride a ___', 'i-e'),
                    sounded('slide', '🛝', 'go down the ___', 'i-e'),
                    sounded('smile', '😁', 'a big ___', 'i-e'),
                    sounded('five', '🖐️', 'I am ___', 'i-e'),
                    sounded('crocodile', '🐊', 'a snappy ___', 'i-e'),
                    sounded('bone', '🦴', 'a dog with a ___', 'o-e'),
                    sounded('rope', '🪢', 'climb the ___', 'o-e'),
                    sounded('rose', '🌹', 'a red ___', 'o-e'),
                    sounded('globe', '🌍', 'spin the ___', 'o-e'),
                    sounded('cone', '🍦', 'an ice cream ___', 'o-e'),
                    sounded('note', '📝', 'write a ___', 'o-e'),
                    sounded('flute', '🪈', 'play the ___', 'u-e'),
                    sounded('cube', '🧊', 'an ice ___', 'u-e'),
                    sounded('tune', '🎵', 'hum a ___', 'u-e'),
                    sounded('tube', '🧪', 'a test ___', 'u-e')
                ]
            },
            {
                id: 'y1a2-norse',
                title: 'wh ph ew oe au ey words',
                subtitle: 'Picture words (whale, phone, stew…)',
                items: [
                    sounded('whale', '🐋', 'a big blue ___', 'wh'),
                    sounded('wheel', '🛞', 'a ___ on a car', 'wh'),
                    sounded('whisk', '🥣', 'mix it with a ___', 'wh'),
                    sounded('phone', '📱', 'ring on the ___', 'ph'),
                    sounded('photo', '📷', 'take a ___', 'ph'),
                    sounded('dolphin', '🐬', 'a ___ jumps in the sea', 'ph'),
                    sounded('trophy', '🏆', 'win a ___', 'ph'),
                    sounded('graph', '📈', 'draw a ___', 'ph'),
                    sounded('stew', '🍲', 'a hot bowl of ___', 'ew'),
                    sounded('screw', '🔩', 'turn the ___', 'ew'),
                    sounded('newt', '🦎', 'a ___ in the pond', 'ew'),
                    sounded('jewel', '💎', 'a shiny red ___', 'ew'),
                    sounded('news', '📰', 'read the ___', 'ew'),
                    sounded('toe', '🦶', 'wiggle your big ___', 'oe'),
                    sounded('doe', '🦌', 'a ___ in the woods', 'oe'),
                    sounded('tiptoe', '🩰', '___ past the doe', 'oe'),
                    sounded('launch', '🚀', '___ the rocket', 'au'),
                    sounded('sauce', '🥫', 'pasta with ___', 'au'),
                    sounded('astronaut', '🧑‍🚀', 'an ___ in space', 'au'),
                    sounded('key', '🔑', 'lock it with a ___', 'ey'),
                    sounded('monkey', '🐒', 'a ___ in a tree', 'ey'),
                    sounded('donkey', '🫏', 'ride the ___', 'ey'),
                    sounded('money', '💰', 'a pot of ___', 'ey'),
                    sounded('honey', '🍯', 'bees make ___', 'ey'),
                    sounded('turkey', '🦃', 'a ___ on the farm', 'ey')
                ]
            },
            {
                id: 'y1a2-soft-c-y-al',
                title: 'c y al words',
                subtitle: 'Picture words (city, baby, walk…)',
                items: [
                    sounded('city', '🏙️', 'a big busy ___', 'c'),
                    sounded('rice', '🍚', 'a bowl of ___', 'c'),
                    sounded('mice', '🐁', 'three little ___', 'c'),
                    sounded('pencil', '✏️', 'draw with a ___', 'c'),
                    sounded('circle', '⭕', 'draw a ___', 'c'),
                    sounded('face', '🙂', 'a happy ___', 'c'),
                    sounded('princess', '👸', 'the ___ in the castle', 'c'),
                    sounded('baby', '👶', 'a ___ in a pram', 'y-baby'),
                    sounded('puppy', '🐶', 'a ___ wags its tail', 'y-baby'),
                    sounded('bunny', '🐰', 'a fluffy ___', 'y-baby'),
                    sounded('teddy', '🧸', 'hug your ___', 'y-baby'),
                    sounded('pony', '🐴', 'ride a ___', 'y-baby'),
                    sounded('lolly', '🍭', 'lick a ___', 'y-baby'),
                    sounded('fairy', '🧚', 'a ___ with wings', 'y-baby'),
                    sounded('walk', '🚶', 'go for a ___', 'al'),
                    sounded('talk', '🗣️', 'we ___ and chat', 'al'),
                    sounded('chalk', '🖍️', 'draw with ___', 'al'),
                    sounded('stalk', '🌱', 'a bean ___', 'al'),
                    sounded('wall', '🧱', 'a brick ___', 'al')
                ]
            }
        ]
    },
    {
        id: 'y1-oa',
        title: "Year 1 · 'oa' Read and Write",
        doc: 'docs/curriculum/year1-oa-read-and-write.md',
        sets: [
            {
                id: 'y1-oa-words',
                title: "'oa' words",
                subtitle: 'Read and write (goat, boat, coat…)',
                items: [
                    word('goat', '🐐', 'the ___ eats grass'),
                    word('boat', '⛵', 'sail the ___'),
                    word('coat', '🧥', 'zip up your ___'),
                    word('road', '🛣️', 'cross the ___'),
                    word('soap', '🧼', 'wash with ___'),
                    word('loaf', '🍞', 'a ___ of bread'),
                    word('toad', '🐸', 'a ___ by the pond'),
                    word('coal', '🪨', 'a lump of ___'),
                    word('goal', '🥅', 'kick it in the ___'),
                    word('foam', '🫧', 'a bath full of ___'),
                    word('moat', '🏰', 'a ___ round the castle')
                ]
            }
        ]
    },
    {
        id: 'y1-common-exception',
        title: 'Year 1 · Common exception words',
        doc: 'docs/curriculum/year1-common-exception-words.md',
        sets: [
            {
                id: 'y1-cew',
                title: 'Common exception words',
                subtitle: 'Year 1 list (words already above are not repeated)',
                items: [
                    word('his', '🎩', '___ hat is red'),
                    word('he', '👨', '___ is my dad'),
                    word('buses', '🚌', 'two red ___'),
                    word('we', '🧒', '___ can play'),
                    word('me', '👀', 'look at ___'),
                    word('be', '😇', 'I will ___ good'),
                    word('push', '🛒', '___ the trolley'),
                    word('was', '🎉', 'it ___ fun'),
                    word('her', '👧', '___ dog is big'),
                    word('my', '🧸', 'this is ___ teddy'),
                    word('you', '🫵', 'I can see ___'),
                    word('they', '👫', '___ go home'),
                    word('all', '👏', 'we ___ clap'),
                    word('are', '😊', 'we ___ happy'),
                    word('ball', '⚽', 'kick the ___'),
                    word('tall', '🦒', 'a ___ giraffe'),
                    word('when', '⏰', '___ is lunch?'),
                    word('what', '❓', '___ is that?'),
                    word('said', '💬', 'Mum ___ hello'),
                    word('so', '🥳', 'I am ___ happy'),
                    word('have', '🐶', 'I ___ a dog'),
                    word('were', '🛝', 'we ___ at the park'),
                    word('out', '🌳', 'go ___ to play'),
                    word('like', '🍦', 'I ___ ice cream'),
                    word('some', '🍭', '___ sweets for me'),
                    word('come', '🤗', '___ and play'),
                    word('there', '👉', 'the cat is over ___'),
                    word('little', '🐣', 'a ___ chick'),
                    word('one', '👃', 'I have ___ nose'),
                    word('do', '🤸', 'what can you ___?'),
                    word('children', '🏫', 'the ___ play'),
                    word('love', '❤️', 'I ___ my mum'),
                    word('oh', '😮', '___ no!'),
                    word('their', '🏡', '___ house is big'),
                    word('people', '👥', 'lots of ___'),
                    word('Mr', '👨‍🏫', '___ Smith'),
                    word('Mrs', '👩‍🏫', '___ Jones'),
                    word('your', '🙌', 'wash ___ hands'),
                    word('ask', '🙋', '___ a question'),
                    word('should', '🛏️', 'you ___ go to bed'),
                    word('would', '🧁', '___ you like a cake?'),
                    word('could', '🤝', '___ you help me?'),
                    word('asked', '🥤', 'she ___ for a drink')
                ]
            }
        ]
    }
];

// The latest school gap sheets (PhonicsTracker, 14 Dec 2026): docs/curriculum/year1-focus-dec-2026.md.
// Every id is an existing item; the 'School gaps' term lists the same objects again (counted once)
// and comes first in the selector so one tap picks the current sheet.
export const SCHOOL_GAP_GPC_IDS = ['ay', 'ou', 'ie', 'ea', 'oy', 'ir', 'ue', 'aw', 'ew', 'oe', 'au', 'i-e', 'o-e', 'y-baby',
    'ai', 'igh', 'ur', 'air', 'ure', 'er'];
export const SCHOOL_GAP_WORDS = ['me', 'her', 'you', 'they', 'what', 'so', 'have', 'were', 'out', 'like', 'some', 'come',
    'do', 'children', 'oh', 'people', 'Mr', 'Mrs', 'your', 'should', 'would', 'could', 'asked', 'house', 'mouse', 'water', 'want'];
{
    const byId = new Map(TERMS.flatMap(t => t.sets).flatMap(s => s.items).map(i => [i.id, i]));
    const pickIds = ids => ids.map(id => {
        if (!byId.has(id)) throw new Error(`School gaps: no curriculum item ${id}`);
        return byId.get(id);
    });
    TERMS.unshift({
        id: 'y1-school-gaps',
        title: 'School gaps · Dec 2026',
        doc: 'docs/curriculum/year1-focus-dec-2026.md',
        sets: [
            { id: 'y1-gaps-sounds', title: 'Sounds to practise', subtitle: 'From the school sheet', items: pickIds(SCHOOL_GAP_GPC_IDS) },
            { id: 'y1-gaps-words', title: 'Words to practise', subtitle: 'From the school sheet', items: pickIds(SCHOOL_GAP_WORDS.map(w => `w-${w.toLowerCase()}`)) }
        ]
    });
}

export const MY_WORDS_SET_ID = 'my-words';

// The learner's own typed words (from the original word games) as practice items.
export function customWordItems(words = []) {
    return words.map(w => ({ id: `my-${w}`, kind: 'word', word: w, emoji: '⭐', mine: true }));
}

export function allSets(words = []) {
    const sets = TERMS.flatMap(t => t.sets);
    if (words.length) {
        sets.push({ id: MY_WORDS_SET_ID, title: 'My words', subtitle: 'Typed in by a grown-up', items: customWordItems(words) });
    }
    return sets;
}

// Every item once. A term may re-list an earlier term's item (the same object): it counts once.
export function allItems(words = []) {
    return [...new Set(allSets(words).flatMap(s => s.items))];
}

export function findItem(id, words = []) {
    return allItems(words).find(i => i.id === id) || null;
}

// Text shown on a tile.
export function label(item) {
    return item.kind === 'gpc' ? item.grapheme : item.word;
}

// The prompt text for a GPC, split into plain text and gaps where the sound's letters go.
// Returns [{ text }, { gap: 'letters' }, ...]. Split digraphs give one gap per letter (c▢k▢).
export function gapSegments(item) {
    const marked = item.gaps || autoGaps(item.phrase || item.example || '', item.grapheme);
    return marked.split(/(\[[^\]]+\])/).filter(Boolean).map(part =>
        part.startsWith('[') ? { gap: part.slice(1, -1) } : { text: part });
}

// The word in a GPC's phrase that best carries its sound: the last word containing it,
// usually the rhyme anchor ("a quirky shirt" → "shirt", "cake by the lake" → "lake").
export function keyWord(item) {
    const words = [{ text: '', hasGap: false }];
    for (const seg of gapSegments(item)) {
        if (seg.gap !== undefined) {
            words[words.length - 1].text += seg.gap;
            words[words.length - 1].hasGap = true;
            continue;
        }
        seg.text.split(' ').forEach((part, i) => {
            if (i > 0) words.push({ text: '', hasGap: false });
            words[words.length - 1].text += part;
        });
    }
    const withSound = words.filter(w => w.hasGap);
    return (withSound[withSound.length - 1] || words[0]).text.replace(/[^\w'-]/g, '');
}

function autoGaps(text, grapheme) {
    const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (/^[a-z]-e$/.test(grapheme)) {
        const vowel = grapheme[0];
        return text.replace(new RegExp(`${esc(vowel)}([^aeiou\\s])e`, 'g'), `[${vowel}]$1[e]`);
    }
    return text.replace(new RegExp(esc(grapheme), 'g'), `[${grapheme}]`);
}
