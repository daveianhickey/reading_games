// Year 1 phonics tests: run with `node test-year1.js` (or `npm test`).
import { JSDOM } from 'jsdom';
import assert from 'assert';

const dom = new JSDOM(`<!DOCTYPE html><html><head></head><body></body></html>`, { url: 'http://localhost/' });
global.window = dom.window;
global.document = dom.window.document;
global.HTMLElement = dom.window.HTMLElement;
global.localStorage = dom.window.localStorage;
global.requestAnimationFrame = cb => setTimeout(() => cb(Date.now()), 16);
global.cancelAnimationFrame = id => clearTimeout(id);

const { TERMS, allItems, findItem, label, gapSegments, keyWord } = await import('./phonics/curriculum.js');
const practice = await import('./phonics/practice.js');
const { renderSelector } = await import('./phonics/selector.js');
const { initMemoryMatch } = await import('./games/memory-match.js');
const games = {
    rocketBay: (await import('./games/year1/rocket-bay.js')).initRocketBay,
    botSnap: (await import('./games/year1/bot-snap.js')).initBotSnap,
    orbit: (await import('./games/year1/orbit-defense.js')).initOrbitDefense,
    mech: (await import('./games/year1/mech-builder.js')).initMechBuilder,
    goatBoat: (await import('./games/year1/goat-boat.js')).initGoatBoat,
    dragonHatch: (await import('./games/year1/dragon-hatch.js')).initDragonHatch,
    bifrostBridge: (await import('./games/year1/bifrost-bridge.js')).initBifrostBridge,
    botLab: (await import('./games/year1/bot-lab.js')).initBotLab,
    dinoDig: (await import('./games/year1/dino-dig.js')).initDinoDig
};
const { wordTiles } = await import('./games/year1/goat-boat.js');
const rw = await import('./games/year1/read-write.js');
const RW_GAMES = {
    dragonHatch: (await import('./games/year1/dragon-hatch.js')).DEFAULTS,
    bifrostBridge: (await import('./games/year1/bifrost-bridge.js')).DEFAULTS,
    botLab: (await import('./games/year1/bot-lab.js')).DEFAULTS,
    dinoDig: (await import('./games/year1/dino-dig.js')).DEFAULTS
};

let failures = 0;
async function test(name, fn) {
    localStorage.clear();
    document.body.innerHTML = '';
    try {
        await fn();
        console.log(`✅ ${name}`);
    } catch (e) {
        failures++;
        console.log(`❌ ${name}\n   ${e.message}`);
    }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const container = () => document.body.appendChild(document.createElement('div'));

await test('curriculum: item ids are unique across all terms', () => {
    const ids = allItems().map(i => i.id);
    assert.strictEqual(new Set(ids).size, ids.length);
});

await test('curriculum: a sound re-listed by a later term is the same item, counted once', () => {
    const a1 = TERMS.find(t => t.id === 'y1-autumn-1').sets.flatMap(s => s.items);
    const a2 = TERMS.find(t => t.id === 'y1-autumn-2').sets.find(s => s.id === 'y1a2-sounds').items;
    for (const id of ['wh', 'ph', 'ew', 'oe', 'au', 'ey', 'a-e', 'e-e', 'i-e', 'o-e', 'u-e', 'c']) {
        assert.strictEqual(a2.find(i => i.id === id), a1.find(i => i.id === id), id);
    }
    assert.strictEqual(allItems().filter(i => i.id === 'a-e').length, 1);
});

await test('curriculum: autumn term 2 has the school list (14 sounds, y and al new) and picture words', () => {
    const term = TERMS.find(t => t.id === 'y1-autumn-2');
    const sounds = term.sets.find(s => s.id === 'y1a2-sounds').items;
    assert.deepStrictEqual(sounds.map(i => i.id), ['wh', 'ph', 'ew', 'oe', 'au', 'ey', 'a-e', 'e-e', 'i-e', 'o-e', 'u-e', 'c', 'y-baby', 'al']);
    assert.deepStrictEqual(sounds.map(i => i.phrase), ['whip with the whisk', 'photo on the phone', 'the crew flew', 'tiptoe past the doe',
        'pause the launch', 'use money to buy honey', 'cake by the lake', 'the athlete competes', 'time to shine', 'note in the envelope',
        'tune on a flute', 'cycle through the city', 'a lovely baby', 'walk along the wall']);
    const pictures = term.sets.filter(s => s.id !== 'y1a2-sounds').flatMap(s => s.items);
    for (const w of pictures) {
        assert.ok(sounds.some(g => g.id === w.sound), `${w.word}: unknown sound ${w.sound}`);
        assert.ok(rw.soundIndexes(w.word, w.sound).length, `${w.word} does not contain its sound ${w.sound}`);
    }
    assert.strictEqual(new Set(pictures.map(i => i.emoji)).size, pictures.length, 'every picture is different');
    for (const g of sounds) assert.ok(pictures.filter(w => w.sound === g.id).length >= 2, `${g.id} needs picture words`);
});

await test('curriculum: the school gaps term (Dec 2026) lists 20 sounds and 27 words, all existing items', () => {
    assert.strictEqual(TERMS[0].id, 'y1-school-gaps', 'comes first in the selector');
    const [sounds, words] = TERMS[0].sets;
    assert.strictEqual(sounds.items.length, 20);
    assert.strictEqual(words.items.length, 27);
    const elsewhere = new Set(TERMS.slice(1).flatMap(t => t.sets).flatMap(s => s.items));
    for (const item of [...sounds.items, ...words.items]) assert.ok(elsewhere.has(item), `${item.id} is the same object as in its own term`);
    assert.deepStrictEqual(sounds.items.slice(0, 8).map(label), ['ay', 'ou', 'ie', 'ea', 'oy', 'ir', 'ue', 'aw']);
});

await test('curriculum: autumn term 1 has all brief content', () => {
    const term = TERMS.find(t => t.id === 'y1-autumn-1');
    const count = id => term.sets.find(s => s.id === id).items.length;
    assert.strictEqual(count('y1a1-revised'), 15);
    assert.strictEqual(count('y1a1-new'), 5);
    assert.strictEqual(count('phase23'), 21);
    assert.strictEqual(count('y1a1-hrsw'), 5);
    assert.strictEqual(count('y1a1-spelling'), 10);
    assert.strictEqual(findItem('a-e').phrase, 'cake by the lake');
});

await test("curriculum: 'oa' read and write sheet has all 11 words, each with the sound", () => {
    const items = TERMS.find(t => t.id === 'y1-oa').sets.find(s => s.id === 'y1-oa-words').items;
    assert.deepStrictEqual(items.map(i => i.word), ['goat', 'boat', 'coat', 'road', 'soap', 'loaf', 'toad', 'coal', 'goal', 'foam', 'moat']);
    items.forEach(i => assert.ok(i.word.includes('oa') && i.clue.includes('___'), i.id));
    assert.strictEqual(new Set(items.map(i => i.emoji)).size, items.length, 'every picture is different');
});

await test('curriculum: common exception words list is complete with no duplicates', () => {
    const given = 'the put of to go into pull his he buses we me be push was her my you they all are ball tall when what said so have were out like some come there little one do children love oh their people Mr Mrs your ask should would could asked'.split(' ');
    const words = allItems().filter(i => i.kind === 'word').map(i => i.word);
    given.forEach(w => assert.ok(words.includes(w), `${w} missing`));
    assert.strictEqual(new Set(words.map(w => w.toLowerCase())).size, words.length);
    assert.strictEqual(TERMS.find(t => t.id === 'y1-common-exception').sets[0].items.length, 43);
});

await test('curriculum: every item can be spoken and pictured', () => {
    for (const item of allItems()) {
        assert.ok(item.emoji, `${item.id} needs an emoji`);
        if (item.kind === 'gpc') assert.ok(item.phrase || item.example, `${item.id} needs a phrase or example`);
        else assert.ok(item.clue, `${item.id} needs a clue`);
    }
});

await test('curriculum: every sound has a gap, and filling the gaps rebuilds the prompt', () => {
    for (const item of allItems().filter(i => i.kind === 'gpc')) {
        const segs = gapSegments(item);
        const gaps = segs.filter(x => x.gap !== undefined);
        assert.ok(gaps.length, `${item.id} has no gap`);
        assert.strictEqual(segs.map(x => x.gap ?? x.text).join(''), item.phrase || item.example, item.id);
        const allowed = item.split ? item.grapheme.split('-') : [item.grapheme];
        gaps.forEach(g => assert.ok(allowed.includes(g.gap), `${item.id}: unexpected gap "${g.gap}"`));
    }
});

await test('curriculum: gaps hide the sound (hair → h▢, cake → c▢k▢, soft c only)', () => {
    const show = id => gapSegments(findItem(id)).map(x => x.gap !== undefined ? '▢' : x.text).join('');
    assert.strictEqual(show('air'), 'h▢');
    assert.strictEqual(show('a-e'), 'c▢k▢ by the l▢k▢');
    assert.strictEqual(show('c'), '▢ycle through the ▢ity');
    assert.strictEqual(show('al'), 'w▢k along the w▢l');
    assert.strictEqual(show('y-baby'), 'a lovel▢ bab▢');
    assert.strictEqual(show('e-e'), 'the athl▢t▢ comp▢t▢s');
});

await test('practice: no selection falls back to game defaults', () => {
    const pool = practice.buildPool({ accepts: i => i.kind === 'gpc', defaults: ['ay', 'ou'] });
    assert.ok(pool.usingDefaults);
    assert.deepStrictEqual(pool.items.map(i => i.id), ['ay', 'ou']);
});

await test('practice: selection is used and filtered by what the game accepts', () => {
    practice.setSelection(['ay', 'w-house', 'ir']);
    const pool = practice.buildPool({ accepts: i => i.kind === 'gpc', defaults: ['ou'] });
    assert.ok(!pool.usingDefaults);
    assert.deepStrictEqual(pool.items.map(i => i.id).sort(), ['ay', 'ir']);
});

await test('practice: minDistinct tops up a small selection', () => {
    practice.setSelection(['ch']);
    const pool = practice.buildPool({ accepts: i => i.kind === 'gpc', defaults: ['ck', 'qu', 'th'], minDistinct: 3 });
    assert.strictEqual(new Set(pool.items.map(label)).size, 3);
    assert.ok(pool.items.some(i => i.id === 'ch'));
});

await test("practice: learner's own typed words can be selected", () => {
    practice.setSelection(['my-dinosaur']);
    const pool = practice.buildPool({ words: ['dinosaur'], accepts: i => i.kind === 'word', defaults: ['w-the'] });
    assert.deepStrictEqual(pool.items.map(label), ['dinosaur']);
});

await test('practice: pickDistinct never repeats a grapheme (oo / ow duplicates)', () => {
    const pool = ['oo-spoon', 'oo-book', 'ow-growl', 'ow-snow'].map(id => findItem(id));
    for (let i = 0; i < 20; i++) {
        const picked = practice.pickDistinct(pool, 4);
        assert.strictEqual(new Set(picked.map(label)).size, picked.length);
    }
});

await test('practice: distractors match kind, split-ness, and differ from target', () => {
    for (let i = 0; i < 20; i++) {
        const target = findItem('i-e');
        const d = practice.pickDistractors(target, [target], 2);
        assert.strictEqual(d.length, 2);
        d.forEach(x => { assert.ok(x.split); assert.notStrictEqual(label(x), 'i-e'); });
        const word = findItem('w-pull');
        practice.pickDistractors(word, [word], 3).forEach(x => assert.strictEqual(x.kind, 'word'));
    }
});

await test('practice: target sequence avoids back-to-back repeats', () => {
    const pool = ['ay', 'ou', 'ie'].map(id => findItem(id));
    const seq = practice.targetSequence(pool, 12);
    for (let i = 1; i < seq.length; i++) assert.notStrictEqual(seq[i].id, seq[i - 1].id);
});

await test('practice: results are recorded', () => {
    practice.recordResult('ay', true);
    practice.recordResult('ay', false);
    assert.deepStrictEqual({ ...practice.getProgress().ay, last: 0 }, { correct: 1, tries: 2, last: 0 });
});

await test('selector: tapping chips and pressing play saves the selection', () => {
    const c = container();
    let done = false;
    renderSelector(c, ['cat'], () => { done = true; });
    c.querySelector('[data-id="ay"]').click();
    c.querySelector('[data-id="my-cat"]').click();
    c.querySelector('[data-id="ay"]').click();
    c.querySelector('[data-all="y1a1-hrsw"]').click();
    c.querySelector('#sel-done').click();
    assert.ok(done);
    assert.deepStrictEqual(practice.getSelection().sort(), ['my-cat', 'w-house', 'w-mouse', 'w-very', 'w-want', 'w-water']);
});

for (const [name, init] of Object.entries(games)) {
    await test(`${name}: renders, shows progress pips and returns to hub cleanly`, async () => {
        const c = container();
        let back = 0;
        init(c, [], () => back++);
        assert.ok(c.querySelector('.y1-game'), 'shell rendered');
        assert.ok(c.querySelectorAll('.y1-pip').length >= 3, 'progress pips');
        assert.ok(c.querySelector('.y1-practising').textContent.startsWith('Starter set'));
        await sleep(50);
        c.querySelector('.y1-back').click();
        assert.strictEqual(back, 1);
        await sleep(50);
    });
}

await test('rocketBay: a wrong pod is dimmed, never penalised', async () => {
    const c = container();
    practice.setSelection(['a-e']);
    games.rocketBay(c, [], () => {});
    assert.strictEqual(c.querySelector('.y1-prompt').textContent.replace(/\s+/g, ''), '🎂ckbythelk', 'letters for the sound are hidden');
    assert.strictEqual(c.querySelectorAll('.bay-gap').length, 4);
    const wrong = [...c.querySelectorAll('.bay-pod')].find(p => p.textContent !== 'a-e');
    wrong.click();
    assert.ok(wrong.classList.contains('dim'));
    assert.strictEqual(c.querySelectorAll('.y1-pip.on').length, 0);
    assert.strictEqual(c.querySelectorAll('.bay-gap.filled').length, 0, 'a wrong answer leaves the gaps empty');
    [...c.querySelectorAll('.bay-pod')].find(p => p.textContent === 'a-e').click();
    assert.deepStrictEqual([...c.querySelectorAll('.bay-gap.filled')].map(g => g.textContent), ['a', 'e', 'a', 'e']);
    c.querySelector('.y1-back').click();
});

await test('orbit: first try earns gold; a guess triggers a recharge and only earns silver', async () => {
    const c = container();
    practice.setSelection(['ir']);
    games.orbit(c, [], () => {});
    const node = text => [...c.querySelectorAll('.orb-node')].find(n => n.textContent === text);
    const wrongNode = () => [...c.querySelectorAll('.orb-node')].find(n => n.textContent !== 'ir');
    const pips = () => [...c.querySelectorAll('.y1-pip.on')];
    await sleep(20);

    node('ir').click();
    await sleep(550);
    assert.strictEqual(pips().length, 1);
    assert.ok(!pips()[0].classList.contains('silver'), 'first try is gold');

    await sleep(1400); // next asteroid (after the key word is said)
    wrongNode().click();
    await sleep(550);
    assert.ok(c.querySelector('.orb').classList.contains('recharging'), 'shield recharges after a wrong hit');
    node('ir').click(); // tapping straight away is ignored while recharging
    await sleep(600);
    assert.strictEqual(pips().length, 1, 'no progress while recharging');
    await sleep(600);
    assert.ok(!c.querySelector('.orb').classList.contains('recharging'));
    node('ir').click();
    await sleep(550);
    assert.strictEqual(pips().length, 2);
    assert.ok(pips()[1].classList.contains('silver'), 'found after a guess is silver');
    c.querySelector('.y1-back').click();
});

await test('curriculum: keyWord picks the word that carries the sound', () => {
    assert.strictEqual(keyWord(findItem('ir')), 'shirt');
    assert.strictEqual(keyWord(findItem('a-e')), 'lake');
    assert.strictEqual(keyWord(findItem('c')), 'city');
    assert.strictEqual(keyWord(findItem('air')), 'hair');
    for (const item of allItems().filter(i => i.kind === 'gpc')) assert.ok(keyWord(item), `${item.id} has a key word`);
});

await test('orbit: the sound is underlined in the phrase, and a hit says its key word', async () => {
    const spoken = [];
    window.speechSynthesis = { cancel() {}, getVoices: () => [], speak: u => spoken.push(u.text) };
    global.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    try {
        const c = container();
        practice.setSelection(['ir']);
        games.orbit(c, [], () => {});
        await sleep(20);
        const marks = [...c.querySelectorAll('.orb-sound')].map(el => el.textContent);
        assert.deepStrictEqual(marks, ['ir', 'ir'], 'both "ir"s in "a quirky shirt" are underlined');
        assert.strictEqual(c.querySelector('.orb-phrase').textContent.replace(/\s+/g, ''), '👕aquirkyshirt', 'the full phrase is still shown');
        [...c.querySelectorAll('.orb-node')].find(n => n.textContent === 'ir').click();
        await sleep(550);
        assert.strictEqual(spoken[spoken.length - 1], 'shirt', 'the key word is said on a hit');
        assert.ok(c.querySelector('.orb-sound').classList.contains('lit'));
        c.querySelector('.y1-back').click();
    } finally {
        delete window.speechSynthesis;
        delete global.SpeechSynthesisUtterance;
    }
});

await test('botSnap: snapping with nothing matching just wiggles', async () => {
    const c = container();
    games.botSnap(c, [], () => {});
    await sleep(30);
    const scan = c.querySelector('#snap-scan b').textContent;
    const targetWord = c.querySelector('#snap-target b').textContent;
    c.querySelector('#snap-btn').click();
    if (scan !== targetWord) assert.strictEqual(c.querySelectorAll('.y1-pip.on').length, 0);
    c.querySelector('.y1-back').click();
});

await test('memoryMatch: one sound card per round, revealed when matched with its written word', async () => {
    const c = container();
    initMemoryMatch(c, ['said', 'was', 'the', 'you', 'they', 'come'], () => {});
    const cards = [...c.querySelectorAll('.memory-card')];
    const sound = cards.filter(card => card.dataset.sound);
    assert.strictEqual(sound.length, 1, 'exactly one sound card');
    const word = sound[0].dataset.word;
    assert.ok(!sound[0].querySelector('.card-front').textContent.includes(word), 'sound card hides its word');
    assert.ok(sound[0].querySelector('.card-front').textContent.includes('🔊'));
    sound[0].click();
    cards.find(card => card !== sound[0] && card.dataset.word === word).click();
    assert.ok(sound[0].classList.contains('matched'));
    assert.strictEqual(sound[0].querySelector('.card-front').textContent, word, 'word shown once matched');
    await sleep(700); // let the delayed "say it again" finish before the next test
});

await test('memoryMatch: every card says its word when flipped, and again on a match', async () => {
    const spoken = [];
    window.speechSynthesis = { cancel() {}, getVoices: () => [], speak: u => spoken.push(u.text) };
    global.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    try {
        const c = container();
        initMemoryMatch(c, ['said', 'was', 'the', 'you', 'they', 'come'], () => {});
        const cards = [...c.querySelectorAll('.memory-card')];
        const first = cards.find(card => !card.dataset.sound);
        first.click();
        assert.deepStrictEqual(spoken, [first.dataset.word], 'flip speaks the word');
        cards.find(card => card !== first && card.dataset.word === first.dataset.word).click();
        await sleep(700);
        assert.deepStrictEqual(spoken, [first.dataset.word, first.dataset.word, first.dataset.word], 'second flip and the match both speak');
        // Flipping the next card straight after a match must not be talked over by the repeat.
        spoken.length = 0;
        const a = cards.find(card => !card.classList.contains('matched') && card.dataset.word !== first.dataset.word);
        const b = cards.find(card => card !== a && card.dataset.word === a.dataset.word);
        a.click(); b.click();
        const next = cards.find(card => !card.classList.contains('matched'));
        next.click();
        await sleep(700);
        assert.strictEqual(spoken[spoken.length - 1], next.dataset.word, 'the new card is the last word heard');
    } finally {
        delete window.speechSynthesis;
        delete global.SpeechSynthesisUtterance;
    }
});

await test('mech: tap hears a word, a wrong word shows in the sentence, the right one completes it', async () => {
    const spoken = [];
    window.speechSynthesis = { cancel() {}, getVoices: () => [], speak: u => spoken.push(u.text) };
    global.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    try {
        const c = container();
        practice.setSelection(['w-want']);
        games.mech(c, [], () => {});
        const gap = c.querySelector('#forge-gap');
        assert.strictEqual(c.querySelector('.forge-sentence').textContent, 'I  a cake', 'sentence shown with an empty gap');
        assert.deepStrictEqual(spoken, ['I blank a cake'], 'a new sentence is read aloud with "blank" in the gap');
        spoken.length = 0;
        const plates = [...c.querySelectorAll('.forge-plate')];
        const right = plates.find(p => p.textContent === 'want');
        const wrong = plates.find(p => p.textContent !== 'want');

        right.dispatchEvent(new window.MouseEvent('click', { bubbles: true, detail: 1 })); // a finger tap
        assert.deepStrictEqual(spoken, ['want'], 'tapping a plate says its word');
        assert.strictEqual(c.querySelectorAll('.y1-pip.on').length, 0, 'tapping does not choose');

        c.querySelector('.y1-speak').click();
        assert.strictEqual(spoken[spoken.length - 1], 'I blank a cake', '🔊 reads the sentence with "blank"');

        wrong.click(); // keyboard-style activation chooses
        assert.ok(gap.classList.contains('wrong'));
        assert.strictEqual(gap.textContent, wrong.textContent, 'the wrong word is tried in the sentence');
        await sleep(850);
        assert.strictEqual(gap.textContent, '');
        assert.ok(wrong.classList.contains('dim'));

        right.click();
        assert.strictEqual(gap.textContent, 'want');
        assert.ok(gap.classList.contains('filled'));
        assert.strictEqual(spoken[spoken.length - 1], 'I want a cake', 'the completed sentence is read aloud');
        await sleep(800);
        assert.strictEqual(c.querySelectorAll('.y1-pip.on').length, 1);
        c.querySelector('.y1-back').click();
    } finally {
        delete window.speechSynthesis;
        delete global.SpeechSynthesisUtterance;
    }
});

await test('goatBoat: oa stays one tile', () => {
    assert.deepStrictEqual(wordTiles('goat'), ['g', 'oa', 't']);
    assert.deepStrictEqual(wordTiles('toast'), ['t', 'oa', 's', 't']);
});

await test('goatBoat: read round never says the word; a wrong picture is named and dimmed; the right one sails on', async () => {
    const spoken = [];
    window.speechSynthesis = { cancel() {}, getVoices: () => [], speak: u => spoken.push(u.text) };
    global.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    try {
        const c = container();
        games.goatBoat(c, [], () => {});
        const target = c.querySelector('.gb-sign').textContent;
        assert.ok(target.includes('oa'), 'starter set is the oa words');
        assert.strictEqual(c.querySelector('.gb-sign .gb-oa').textContent, 'oa', 'the sound is marked');
        assert.ok(!spoken.includes(target), 'the word to read is not spoken');
        const pics = [...c.querySelectorAll('.gb-pic')];
        assert.strictEqual(pics.length, 3);
        assert.strictEqual(new Set(pics.map(p => p.textContent)).size, 3, 'three different pictures');
        const wrong = pics.find(p => p.dataset.word !== target);
        wrong.click();
        assert.ok(wrong.classList.contains('dim'));
        assert.strictEqual(spoken[spoken.length - 1], wrong.dataset.word, 'the wrong picture says its own name');
        assert.strictEqual(c.querySelectorAll('.y1-pip.on').length, 0);
        pics.find(p => p.dataset.word === target).click();
        assert.strictEqual(spoken[spoken.length - 1], target, 'read it again to check');
        assert.strictEqual(c.querySelectorAll('.y1-pip.on').length, 1);
        assert.ok(c.querySelector('.y1-pip.on').classList.contains('silver'), 'found after a miss is silver');
        assert.deepStrictEqual({ ...practice.getProgress()[`w-${target}`], last: 0 }, { correct: 0, tries: 1, last: 0 });
        c.querySelector('.y1-back').click();
    } finally {
        delete window.speechSynthesis;
        delete global.SpeechSynthesisUtterance;
    }
});

await test('goatBoat: write round has oa in place; letters go in order, a wrong letter just wiggles', async () => {
    const spoken = [];
    window.speechSynthesis = { cancel() {}, getVoices: () => [], speak: u => spoken.push(u.text) };
    global.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    try {
        const c = container();
        games.goatBoat(c, [], () => {});
        const first = c.querySelector('.gb-sign').textContent;
        c.querySelector(`.gb-pic[data-word="${first}"]`).click();
        assert.ok(!c.querySelector('.y1-pip.on').classList.contains('silver'), 'first try is gold');
        await sleep(2100); // boat sails, next round
        const slots = () => [...c.querySelectorAll('.gb-slot')];
        const target = spoken[spoken.length - 1];
        assert.notStrictEqual(target, first, 'a new word');
        assert.deepStrictEqual(slots().map(s => s.textContent), ['', 'oa', ''], 'oa is already in place');
        assert.strictEqual(c.querySelector('.gb-picture').textContent, findItem(`w-${target}`).emoji, 'the picture is shown and spoken');
        const tile = t => [...c.querySelectorAll('.gb-tile')].find(x => x.textContent === t && x.style.visibility !== 'hidden');
        assert.strictEqual(c.querySelectorAll('.gb-tile').length, 4, 'two letters needed plus two decoys');
        tile(target[3]).click(); // last letter first: not yet
        assert.strictEqual(slots()[0].textContent, '');
        tile(target[0]).click();
        tile(target[3]).click();
        assert.deepStrictEqual(slots().map(s => s.textContent), [target[0], 'oa', target[3]]);
        assert.strictEqual(c.querySelectorAll('.y1-pip.on').length, 2);
        assert.ok(c.querySelectorAll('.y1-pip.on')[1].classList.contains('silver'));
        c.querySelector('.y1-back').click();
    } finally {
        delete window.speechSynthesis;
        delete global.SpeechSynthesisUtterance;
    }
});

await test('readWrite: the sound is found in the right place (split digraphs, soft c, final y)', () => {
    const show = (w, snd) => rw.wordSlots(w, snd).map(x => x.sound ? `[${x.text}]` : x.text).join('');
    assert.strictEqual(show('kite', 'i-e'), 'k[i]t[e]');
    assert.strictEqual(show('grapes', 'a-e'), 'gr[a]p[e]s');
    assert.strictEqual(show('athlete', 'e-e'), 'athl[e]t[e]');
    assert.strictEqual(show('centipede', 'e-e'), 'centip[e]d[e]');
    assert.strictEqual(show('circle', 'c'), '[c]ircle');
    assert.strictEqual(show('pencil', 'c'), 'pen[c]il');
    assert.strictEqual(show('puppy', 'y-baby'), 'pupp[y]');
    assert.strictEqual(show('dolphin', 'ph'), 'dol[ph]in');
    assert.strictEqual(show('monkey', 'ey'), 'monk[ey]');
    assert.strictEqual(show('chalk', 'al'), 'ch[al]k');
});

await test('readWrite: every starter word is pictured, has its sound and fits the game', () => {
    for (const [name, defaults] of Object.entries(RW_GAMES)) {
        assert.ok(defaults.length >= 8, `${name} starter set`);
        const items = defaults.map(id => findItem(id));
        items.forEach((item, k) => assert.ok(item && item.sound && item.emoji, `${name}: ${defaults[k]}`));
        assert.strictEqual(new Set(items.map(i => i.emoji)).size, items.length, `${name}: pictures differ`);
        assert.ok(items.filter(i => rw.lettersToWrite(i.word, i.sound) <= rw.MAX_LETTERS_TO_WRITE).length >= 6, `${name}: enough words to write`);
    }
});

for (const name of Object.keys(RW_GAMES)) {
    await test(`${name}: read round never says the word; a wrong picture is named; write round has the sound in place`, async () => {
        const spoken = [];
        window.speechSynthesis = { cancel() {}, getVoices: () => [], speak: u => spoken.push(u.text) };
        global.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
        try {
            const c = container();
            games[name](c, [], () => {});
            const sign = c.querySelector('.rw-sign');
            const target = sign.textContent;
            const item = findItem(`w-${target}`);
            assert.ok(RW_GAMES[name].includes(item.id), 'starter word');
            assert.strictEqual([...sign.querySelectorAll('.rw-snd')].map(x => x.textContent).join(''),
                rw.soundIndexes(target, item.sound).map(i => target[i]).join(''), 'the sound is marked');
            assert.ok(!spoken.includes(target), 'the word to read is not spoken');
            const pics = [...c.querySelectorAll('.rw-pic')];
            assert.strictEqual(pics.length, 3);
            assert.strictEqual(new Set(pics.map(p => p.textContent)).size, 3, 'three different pictures');
            const wrong = pics.find(p => p.dataset.word !== target);
            wrong.click();
            assert.ok(wrong.classList.contains('dim'));
            assert.strictEqual(spoken[spoken.length - 1], wrong.dataset.word, 'the wrong picture says its own name');
            assert.strictEqual(c.querySelectorAll('.y1-pip.on').length, 0);
            pics.find(p => p.dataset.word === target).click();
            // Read it again to check. Games with sound families say "hay... like rain!" and show the family card.
            const family = name === 'dinoDig' ? (await import('./games/year1/dino-dig.js')).FAMILIES[item.sound] : null;
            assert.strictEqual(spoken[spoken.length - 1], family ? `${target}... like ${family.word}!` : target, 'read it again to check');
            if (family) assert.strictEqual(c.querySelector('.rw-family').textContent, `${findItem(item.sound).grapheme} sounds like ${family.like} in ${family.word}`);
            else assert.ok(!c.querySelector('.rw-family'), 'no family card unless the game asks for one');
            assert.ok(c.querySelector('.y1-pip.on').classList.contains('silver'));
            await sleep(family ? 3200 : 2000);
            const slots = [...c.querySelectorAll('.rw-slot')];
            if (slots.length) {
                // Write round: the sound's letters are filled in, the rest are empty, and letters go in order.
                const word = spoken[spoken.length - 1];
                const w = findItem(`w-${word}`);
                assert.deepStrictEqual(slots.map(s => s.textContent), rw.wordSlots(word, w.sound).map(p => p.sound ? p.text : ''));
                for (const s of slots.filter(x => !x.classList.contains('filled'))) {
                    [...c.querySelectorAll('.rw-tile')].find(t => t.textContent === s.dataset.want && t.style.visibility !== 'hidden').click();
                }
                assert.strictEqual(slots.map(s => s.textContent).join(''), word);
                assert.strictEqual(c.querySelectorAll('.y1-pip.on').length, 2);
                assert.ok(!c.querySelectorAll('.y1-pip.on')[1].classList.contains('silver'), 'first try is gold');
            } else {
                assert.ok(c.querySelector('.rw-sign'), 'a long word stays a read round');
            }
            c.querySelector('.y1-back').click();
        } finally {
            delete window.speechSynthesis;
            delete global.SpeechSynthesisUtterance;
        }
    });
}

for (const name of Object.keys(RW_GAMES)) {
    await test(`${name}: four words grow the scene into the finale, which ends on a named trophy card`, async () => {
        // Speed the game's pauses up so the whole game (four words + finale) runs in moments.
        const realTimeout = global.setTimeout;
        global.setTimeout = (fn, ms, ...rest) => realTimeout(fn, Math.min(ms || 0, 4), ...rest);
        try {
            const c = container();
            games[name](c, [], () => {});
            assert.ok(c.querySelector('.rw-scene svg.sk-svg'), 'the scene is an illustrated SVG');
            // Camera moves run on the real clock, so allow real time for the finale.
            const deadline = Date.now() + 20000;
            while (!c.querySelector('.y1-reward') && Date.now() < deadline) {
                const sign = c.querySelector('.rw-sign');
                if (sign) [...c.querySelectorAll('.rw-pic')].find(p => p.dataset.word === sign.textContent)?.click();
                const slot = c.querySelector('.rw-slot:not(.filled)');
                if (slot) [...c.querySelectorAll('.rw-tile')].find(t => t.textContent === slot.dataset.want && t.style.visibility !== 'hidden')?.click();
                await sleep(5);
            }
            assert.ok(c.querySelector('.rw.finale'), 'the scene grew into the finale');
            const reward = c.querySelector('.y1-reward');
            assert.ok(reward, 'the reward card appears');
            assert.ok(reward.querySelector('.rw-trophy svg'), 'the trophy shows a picture of what he made');
            assert.ok(reward.querySelector('.rw-trophy-name').textContent.trim().length > 2, 'and its name');
            assert.strictEqual(reward.querySelector('.y1-reward-sub').textContent, '⭐⭐⭐⭐', 'four first-try stars');
            reward.querySelector('.y1-home').click();
        } finally {
            global.setTimeout = realTimeout;
        }
    });
}

const backup = await import('./backup.js');

await test('backup: saves every progress key (Torch Quest, stories, stickers, words) and nothing else', () => {
    localStorage.setItem('y1Quest', JSON.stringify({ items: { 'w-said': { tier: 2 } }, levels: { 'w1-1': { stars: 3 } }, bolts: 40 }));
    localStorage.setItem('y1Stories', JSON.stringify({ torch: { done: true } }));
    localStorage.setItem('y1Stickers', JSON.stringify(['🚀']));
    localStorage.setItem('readingWords', JSON.stringify(['cat', 'dog', 'sun']));
    localStorage.setItem('someOtherSite', 'x');
    localStorage.setItem(backup.LAST_BACKUP_KEY, '123');
    const b = backup.makeBackup(localStorage, Date.UTC(2026, 11, 16));
    assert.strictEqual(b.app, 'reading-games');
    assert.strictEqual(b.saved, '2026-12-16T00:00:00.000Z');
    assert.deepStrictEqual(Object.keys(b.data), ['readingWords', 'y1Quest', 'y1Stickers', 'y1Stories']);
    assert.strictEqual(backup.backupFileName(Date.UTC(2026, 11, 16, 12)), 'reading-games-backup-2026-12-16.json');
});

await test('backup: restoring brings back exactly the saved progress, and removes progress made since', () => {
    localStorage.setItem('y1Quest', JSON.stringify({ items: {}, levels: { 'w1-1': { stars: 2 } }, bolts: 12 }));
    localStorage.setItem('readingWords', JSON.stringify(['cat', 'dog', 'sun']));
    const text = JSON.stringify(backup.makeBackup());
    localStorage.clear(); // e.g. site data cleared
    localStorage.setItem('y1Stickers', JSON.stringify(['🌟'])); // played a bit afterwards
    localStorage.setItem('unrelated', 'keep');
    backup.restoreBackup(backup.readBackup(text));
    assert.deepStrictEqual(JSON.parse(localStorage.getItem('y1Quest')).levels, { 'w1-1': { stars: 2 } });
    assert.deepStrictEqual(JSON.parse(localStorage.getItem('readingWords')), ['cat', 'dog', 'sun']);
    assert.strictEqual(localStorage.getItem('y1Stickers'), null);
    assert.strictEqual(localStorage.getItem('unrelated'), 'keep');
});

await test('backup: a wrong, damaged or newer file is refused before anything changes', () => {
    localStorage.setItem('y1Quest', '{"bolts":5}');
    assert.throws(() => backup.readBackup('not json'), /isn't a Reading Games backup/);
    assert.throws(() => backup.readBackup('{"app":"other","version":1,"data":{}}'), /isn't a Reading Games backup/);
    assert.throws(() => backup.readBackup('{"app":"reading-games","version":99,"data":{}}'), /newer version/);
    assert.throws(() => backup.readBackup('{"app":"reading-games","version":1,"data":{"evil":"1"}}'), /damaged/);
    assert.throws(() => backup.readBackup('{"app":"reading-games","version":1,"data":{"y1Quest":"{broken"}}'), /damaged/);
    assert.strictEqual(localStorage.getItem('y1Quest'), '{"bolts":5}');
});

await test('backup: if the browser refuses to save, the old progress is put back', () => {
    localStorage.setItem('y1Quest', '{"bolts":5}');
    const b = { app: 'reading-games', version: 1, data: { y1Quest: '{"bolts":9}', y1Stories: '{}' } };
    const real = Object.getPrototypeOf(localStorage).setItem;
    let calls = 0;
    Object.getPrototypeOf(localStorage).setItem = function (k, v) {
        if (++calls === 2) throw new Error('QuotaExceededError');
        return real.call(this, k, v);
    };
    try {
        assert.throws(() => backup.restoreBackup(b), /Your progress hasn't changed/);
    } finally {
        Object.getPrototypeOf(localStorage).setItem = real;
    }
    assert.strictEqual(localStorage.getItem('y1Quest'), '{"bolts":5}');
    assert.strictEqual(localStorage.getItem('y1Stories'), null);
});

await test('backup: asks the browser to keep the data, and copes when it cannot', async () => {
    let asked = 0;
    assert.strictEqual(await backup.requestPersistentStorage({ storage: { persisted: async () => false, persist: async () => { asked++; return true; } } }), true);
    assert.strictEqual(asked, 1);
    assert.strictEqual(await backup.requestPersistentStorage({ storage: { persisted: async () => true, persist: async () => { asked++; return true; } } }), true);
    assert.strictEqual(asked, 1, 'not asked again once granted');
    assert.strictEqual(await backup.requestPersistentStorage({}), false);
    assert.strictEqual(await backup.requestPersistentStorage(null), false);
    assert.strictEqual(await backup.requestPersistentStorage({ storage: { persist: async () => { throw new Error('no'); } } }), false);
});

console.log(failures ? `\n${failures} test(s) failed` : '\nAll Year 1 tests passed');
process.exit(failures ? 1 : 0);
