// Bot Battle tests (Game 11, docs/bot-battle-design.md): run with `node test-battle.js` (part of `npm test`).
import { JSDOM } from 'jsdom';
import assert from 'assert';

const dom = new JSDOM(`<!DOCTYPE html><html><head></head><body></body></html>`, { url: 'http://localhost/' });
global.window = dom.window;
global.document = dom.window.document;
global.HTMLElement = dom.window.HTMLElement;
global.localStorage = dom.window.localStorage;
global.requestAnimationFrame = cb => setTimeout(() => cb(Date.now()), 16);
global.cancelAnimationFrame = id => clearTimeout(id);

const o = await import('./games/year1/orders.js');
const { initBotBattle } = await import('./games/year1/bot-battle.js');
const d = await import('./stories/decodable.js');
const backup = await import('./backup.js');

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
function mulberry32(a) {
    return () => {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
const bare = w => w.replace(/[^A-Za-z']/g, '').toLowerCase();
// The right answer to an order, as a reader would carry it out.
const rightPick = ord => ({ hero: ord.hero, verb: ord.verb, target: ord.target });

// ---------- Orders ----------

await test('orders: every word of every order is one he can read', () => {
    const rng = mulberry32(1);
    const bad = new Set();
    for (const m of o.MISSIONS) {
        for (let i = 0; i < 300; i++) {
            const ord = o.makeOrder(m, rng, null, { boss: i % 10 === 0 });
            ord.words.forEach(w => { if (!d.whyReadable(bare(w.text), o.NAMES)) bad.add(bare(w.text)); });
            assert.ok(ord.words.length >= 2 && ord.words.length <= 12, `${ord.text}: 2–12 words`);
        }
    }
    assert.deepStrictEqual([...bad], []);
});

await test('orders: every choice he makes is decided by a word in the order', () => {
    const rng = mulberry32(2);
    for (const m of o.MISSIONS) {
        const ch = o.choices(m);
        for (let i = 0; i < 200; i++) {
            const boss = m.stage >= 2 && i % 7 === 0;
            const ord = o.makeOrder(m, rng, null, { boss });
            const slots = new Set(ord.words.map(w => w.slot).filter(Boolean));
            if (ch.hero) assert.ok(slots.has('hero'), `${ord.text}: names the robot`);
            if (ch.verb) assert.ok(slots.has('verb'), `${ord.text}: names the action`);
            else assert.ok(!slots.has('verb'));
            if (!boss) { assert.ok(slots.has('size') && slots.has('colour'), `${ord.text}: size and colour`); }
            // The words say the answer.
            const text = ord.text.toLowerCase();
            if (ch.hero) assert.ok(text.includes(ord.hero), ord.text);
            assert.ok(text.includes(ord.verb), ord.text);
            if (!boss) {
                const [size, colour] = ord.target.split('-');
                assert.ok(text.includes(colour) && (text.includes(size) || (size === 'little' && m.small && text.includes('small'))), ord.text);
            }
        }
    }
});

await test('orders: the deciding words move around the sentence, and never repeat the last answer', () => {
    const rng = mulberry32(3);
    const m = o.MISSIONS[5];
    const places = { hero: new Set(), verb: new Set(), colour: new Set() };
    let prev = null;
    for (let i = 0; i < 300; i++) {
        const ord = o.makeOrder(m, rng, prev);
        if (prev) assert.ok(!(prev.hero === ord.hero && prev.verb === ord.verb && prev.target === ord.target), 'not the same answer twice running');
        for (const k of Object.keys(places)) o.slotWords(ord, [k]).forEach(idx => places[k].add(o.place(idx, ord.words.length)));
        prev = ord;
    }
    assert.ok(places.hero.size >= 2 && places.verb.size >= 2 && places.colour.size >= 2, JSON.stringify(Object.fromEntries(Object.entries(places).map(([k, v]) => [k, [...v]]))));
    const kinds = new Set(Array.from({ length: 100 }, () => o.makeOrder(m, rng).text.split(' ').length > 7));
    assert.strictEqual(kinds.size, 2, 'mission 6 mixes one- and two-sentence orders');
    assert.ok(Array.from({ length: 200 }, () => o.makeOrder(o.MISSIONS[4], rng).text).some(t => t.includes('small')), 'mission 5 uses small for little');
});

await test('orders: checking an answer names exactly the wrong parts', () => {
    const m = o.MISSIONS[3];
    const ord = o.makeOrder(m, mulberry32(4));
    assert.deepStrictEqual(o.checkOrder(ord, rightPick(ord), m), []);
    const otherHero = m.heroes.find(h => h !== ord.hero);
    const otherVerb = o.VERBS.find(v => v !== ord.verb);
    const [size, colour] = ord.target.split('-');
    const otherSize = size === 'big' ? 'little' : 'big';
    assert.deepStrictEqual(o.checkOrder(ord, { ...rightPick(ord), hero: otherHero }, m), ['hero']);
    assert.deepStrictEqual(o.checkOrder(ord, { ...rightPick(ord), verb: otherVerb }, m), ['verb']);
    assert.deepStrictEqual(o.checkOrder(ord, { ...rightPick(ord), target: `${otherSize}-${colour}` }, m), ['size']);
    const idx = o.slotWords(ord, ['size']);
    assert.ok(idx.length === 1 && ['big', 'little', 'small'].includes(bare(ord.words[idx[0]].text)));
    // Mission 1: only the bot counts.
    const m1 = o.MISSIONS[0];
    const o1 = o.makeOrder(m1, mulberry32(5));
    assert.ok(/^Zap the (big|little) (red|blue) bot\.$/.test(o1.text), o1.text);
    assert.deepStrictEqual(o.checkOrder(o1, { target: o1.target, verb: 'grab', hero: 'hook' }, m1), []);
});

await test('orders: there is time to read before GO counts', () => {
    const ord = o.makeOrder(o.MISSIONS[5], mulberry32(6));
    assert.strictEqual(o.readMs(ord), ord.words.length * o.READ_MS_PER_WORD);
});

// ---------- Battles ----------

function playPerfect(m, rng) {
    const b = o.createBattle(m, rng);
    while (!b.done) { b.next(); b.answer(rightPick(b.order)); }
    return b;
}

await test('battle: a careful reader wins every mission with 3 stars; a boss order from mission 2', () => {
    for (const m of o.MISSIONS) {
        const b = playPerfect(m, mulberry32(m.id));
        assert.ok(b.done && !b.failed);
        assert.strictEqual(b.stars(), 3);
        assert.strictEqual(b.total, m.stage >= 2 ? 6 : 5);
        assert.strictEqual(b.orderLog.length, b.total);
        assert.ok(b.orderLog.every(l => l.firstTry && l.wrong.length === 0));
    }
});

await test('battle: wrong answers cost shields; three wrong ends the mission; help costs the third star', () => {
    const m = o.MISSIONS[1];
    let b = o.createBattle(m, mulberry32(7));
    b.next();
    const wrongVerb = o.VERBS.find(v => v !== b.order.verb);
    assert.deepStrictEqual(b.answer({ ...rightPick(b.order), verb: wrongVerb }), { ok: false, wrong: ['verb'] });
    assert.strictEqual(b.shields, 2);
    b.answer(rightPick(b.order));
    assert.strictEqual(b.orderLog[0].firstTry, false);
    assert.deepStrictEqual(b.orderLog[0].wrong, ['verb']);
    while (!b.done) { b.next(); b.answer(rightPick(b.order)); }
    assert.strictEqual(b.stars(), 2);

    b = o.createBattle(m, mulberry32(8));
    b.next();
    assert.ok(b.scan() && b.scan());
    assert.ok(!b.scan(), 'only two scans an order');
    while (!b.done) { b.answer(rightPick(b.order)); if (!b.done) b.next(); }
    assert.strictEqual(b.stars(), 2, 'help: no third star');

    b = o.createBattle(m, mulberry32(9));
    b.next();
    for (let i = 0; i < 3; i++) b.answer({ ...rightPick(b.order), verb: wrongVerb === b.order.verb ? o.VERBS.find(v => v !== wrongVerb) : wrongVerb });
    assert.ok(b.failed);
});

await test('battle: guessing cannot win (a smart guesser that never repeats a wrong choice)', () => {
    const rng = mulberry32(10);
    const pickOf = list => list[Math.floor(rng() * list.length)];
    for (const m of o.MISSIONS) {
        const ch = o.choices(m);
        const ids = o.missionBots(m).map(b => b.id);
        let wins = 0;
        const N = 2000;
        for (let n = 0; n < N; n++) {
            const b = o.createBattle(m, rng);
            while (!b.done && !b.failed) {
                b.next();
                const ruled = { hero: new Set(), verb: new Set(), target: new Set() };
                let guess = {};
                while (!b.failed) {
                    const choose = (k, list) => guess[k] && !ruled[k].has(guess[k]) ? guess[k] : pickOf(list.filter(x => !ruled[k].has(x)));
                    guess = {
                        hero: ch.hero ? choose('hero', m.heroes) : m.heroes[0],
                        verb: ch.verb ? choose('verb', o.VERBS) : 'zap',
                        target: b.order.boss ? 'darkstorm' : choose('target', ids)
                    };
                    const r = b.answer(guess);
                    if (r.ok) break;
                    if (r.wrong.includes('hero')) ruled.hero.add(guess.hero);
                    if (r.wrong.includes('verb')) ruled.verb.add(guess.verb);
                    if (r.wrong.includes('size') || r.wrong.includes('colour')) ruled.target.add(guess.target);
                }
            }
            if (b.done) wins++;
        }
        assert.ok(wins / N < 0.05, `mission ${m.id}: a guesser wins ${(100 * wins / N).toFixed(1)}% (must be under 5%)`);
        console.log(`   mission ${m.id}: guesser wins ${(100 * wins / N).toFixed(2)}%`);
    }
});

await test('battle: progress is saved as y1Battle (so it is backed up), missions unlock in order, the log is summed up', () => {
    let state = o.loadBattle();
    assert.ok(o.isMissionUnlocked(state, 0) && !o.isMissionUnlocked(state, 1));
    const b = o.createBattle(o.MISSIONS[0], mulberry32(11));
    b.next();
    b.answer({ ...rightPick(b.order), target: b.order.target.startsWith('big') ? b.order.target.replace('big', 'little') : b.order.target.replace('little', 'big') });
    b.answer(rightPick(b.order));
    while (!b.done) { b.next(); b.answer(rightPick(b.order)); }
    state = o.recordMission(state, b);
    o.saveBattle(state);
    state = o.loadBattle();
    assert.ok(o.isMissionUnlocked(state, 1));
    assert.strictEqual(state.missions[1].stars, 2);
    const s = o.summary(state.log);
    assert.strictEqual(s.orders, 5);
    assert.strictEqual(s.firstTry, 80);
    assert.strictEqual(s.kinds.size, 1);
    assert.strictEqual(s.places.start + s.places.middle + s.places.end, 1);
    assert.ok(backup.isBackupKey('y1Battle'), 'y1Battle is in the backup');
});

// ---------- Screen ----------

function stubSpeech() {
    const spoken = [];
    window.speechSynthesis = { cancel() {}, getVoices: () => [], speak: u => spoken.push(u.text) };
    global.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    return spoken;
}
function unstubSpeech() {
    delete window.speechSynthesis;
    delete global.SpeechSynthesisUtterance;
}
async function settle(api, el, ms = 400) {
    for (let i = 0; i < ms / 5; i++) {
        await sleep(5);
        if (el.querySelector('.bb-end')) return;
    }
}
function carryOut(el, api) {
    const ord = api.battle.order;
    el.querySelector(`.bb-hero[data-hero="${ord.hero}"]`)?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    el.querySelector(`.bb-verb[data-verb="${ord.verb}"]`)?.click();
    if (!ord.boss) el.querySelector(`.bb-bot[data-bot="${ord.target}"]`).dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    el.querySelector('.bb-go').click();
}
const done = new WeakSet();
// Wait for the next new order on the card (index i), then remember it as handled.
async function waitForOrder(api, el, index) {
    for (let i = 0; i < 300; i++) {
        const b = api.battle;
        const shown = [...el.querySelectorAll('.bb-word')].map(w => w.textContent).join(' ');
        if (b.order && b.index === index && !done.has(b.order) && shown === b.order.text) { done.add(b.order); return; }
        await sleep(5);
    }
    throw new Error(`order ${index + 1} never came`);
}

await test('screen: missions list, only mission 1 open; a mission rolls out and shows an order that is not spoken', async () => {
    const spoken = stubSpeech();
    try {
        const el = document.body.appendChild(document.createElement('div'));
        let back = false;
        const api = initBotBattle(el, [], () => { back = true; }, { fast: true, readMsPerWord: 0, rng: mulberry32(12) });
        const cards = el.querySelectorAll('.bb-mission');
        assert.strictEqual(cards.length, 6);
        assert.strictEqual(el.querySelectorAll('.bb-mission:not([disabled])').length, 1);
        assert.ok(/No orders read yet/.test(el.querySelector('.bb-grown').textContent));
        cards[0].click();
        await api.ready;
        assert.strictEqual(el.querySelectorAll('.bb-hero').length, 1);
        assert.strictEqual(el.querySelectorAll('.bb-bot').length, 4);
        assert.strictEqual(el.querySelectorAll('.bb-verb').length, 0, 'mission 1: zap only');
        const ord = api.battle.order;
        assert.deepStrictEqual([...el.querySelectorAll('.bb-word')].map(b => b.textContent), ord.words.map(w => w.text));
        assert.ok(!spoken.includes(ord.text), 'the order is not read to him');
        el.querySelector('.y1-back').click();
        assert.ok(el.querySelector('.bb-missions'), 'back to missions');
        el.querySelector('.bb-back').click();
        assert.ok(back);
    } finally { unstubSpeech(); }
});

await test('screen: GO too soon, or with something missing, does nothing; word help is limited', async () => {
    const spoken = stubSpeech();
    try {
        localStorage.setItem('y1Battle', JSON.stringify({ missions: { 1: { stars: 3, wins: 1, fails: 0 }, 2: { stars: 3, wins: 1, fails: 0 }, 3: { stars: 3, wins: 1, fails: 0 } }, log: [] }));
        const el = document.body.appendChild(document.createElement('div'));
        const api = initBotBattle(el, [], () => {}, { fast: true, readMsPerWord: 100000, rng: mulberry32(13) });
        el.querySelectorAll('.bb-mission')[3].click();
        await api.ready;
        carryOut(el, api);
        assert.strictEqual(api.battle.index, 0);
        assert.strictEqual(api.battle.shields, 3, 'no penalty');
        assert.ok(/Read the order first/.test(el.querySelector('.y1-prompt').textContent));
        const words = el.querySelectorAll('.bb-word');
        words[0].click(); words[1].click(); words[2].click();
        assert.strictEqual(api.battle.scans, 0);
        assert.ok(spoken.includes('No more help. You can do it!'));
        assert.ok(api.battle.helped);
    } finally { unstubSpeech(); }
});

await test('screen: a wrong order costs a shield and lights the wrong words; a right one is spoken after he acts', async () => {
    const spoken = stubSpeech();
    try {
        localStorage.setItem('y1Battle', JSON.stringify({ missions: { 1: { stars: 3, wins: 1, fails: 0 }, 2: { stars: 3, wins: 1, fails: 0 }, 3: { stars: 3, wins: 1, fails: 0 } }, log: [] }));
        const el = document.body.appendChild(document.createElement('div'));
        const api = initBotBattle(el, [], () => {}, { fast: true, readMsPerWord: 0, rng: mulberry32(14) });
        el.querySelectorAll('.bb-mission')[3].click();
        await api.ready;
        await waitForOrder(api, el, 0);
        assert.strictEqual(el.querySelectorAll('.bb-hero').length, 3);
        assert.strictEqual(el.querySelectorAll('.bb-bot').length, 6);
        assert.strictEqual(el.querySelectorAll('.bb-verb').length, 3);
        assert.ok([...el.querySelectorAll('.bb-verb')].every(b => !/[a-z]/i.test(b.textContent)), 'action buttons are icons, not words');
        const ord = api.battle.order;
        el.querySelector(`.bb-hero[data-hero="${ord.hero}"]`).dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
        el.querySelector(`.bb-verb[data-verb="${o.VERBS.find(v => v !== ord.verb)}"]`).click();
        el.querySelector(`.bb-bot[data-bot="${ord.target}"]`).dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
        el.querySelector('.bb-go').click();
        assert.strictEqual(api.battle.shields, 2);
        assert.strictEqual(el.querySelectorAll('.bb-shield.off').length, 1);
        const lit = [...el.querySelectorAll('.bb-word.hint')].map(b => b.textContent.replace(/[^a-z]/gi, ''));
        assert.deepStrictEqual(lit, [ord.verb], 'the action word glows');
        assert.ok(!spoken.includes(ord.text));
        await sleep(20);
        assert.ok(!el.querySelector('.bb-verb.on'), 'the wrong action is cleared');
        assert.ok(el.querySelector(`.bb-hero[data-hero="${ord.hero}"]`).classList.contains('on'), 'the right robot stays chosen');
        el.querySelector(`.bb-verb[data-verb="${ord.verb}"]`).click();
        el.querySelector('.bb-go').click();
        assert.ok(spoken.includes(ord.text), 'the hero shouts the order once it is right');
        await waitForOrder(api, el, 1);
        assert.strictEqual(api.battle.index, 1);
        assert.notStrictEqual(api.battle.order, ord);
    } finally { unstubSpeech(); }
});

await test('screen: a whole mission, boss and finale; stars saved, the next mission opens', async () => {
    stubSpeech();
    try {
        localStorage.setItem('y1Battle', JSON.stringify({ missions: { 1: { stars: 3, wins: 1, fails: 0 } }, log: [] }));
        const el = document.body.appendChild(document.createElement('div'));
        const api = initBotBattle(el, [], () => {}, { fast: true, readMsPerWord: 0, rng: mulberry32(15) });
        el.querySelectorAll('.bb-mission')[1].click();
        await api.ready;
        for (let i = 0; i < api.battle.total; i++) {
            await waitForOrder(api, el, i);
            if (i === 5) {
                assert.ok(api.battle.order.boss, 'the sixth order is the boss order');
                assert.ok(el.querySelector('.bb-order').classList.contains('boss'));
                assert.ok(/Darkstorm/.test(api.battle.order.text));
            }
            carryOut(el, api);
        }
        await settle(api, el, 1000);
        const end = el.querySelector('.bb-end');
        assert.ok(end, 'the end card');
        assert.ok(/Mission complete/.test(end.textContent));
        assert.ok(end.querySelector('.bb-stars').textContent.startsWith('★★★'));
        const saved = JSON.parse(localStorage.getItem('y1Battle'));
        assert.strictEqual(saved.missions[2].stars, 3);
        assert.strictEqual(saved.log.length, 6);
        assert.ok(JSON.parse(localStorage.getItem('y1Stickers') || '[]').length === 1, '3 stars: a sticker');
        end.querySelector('#bb-missions').click();
        assert.strictEqual(el.querySelectorAll('.bb-mission:not([disabled])').length, 3);
    } finally { unstubSpeech(); }
});

await test('screen: three wrong orders: the Storm Bots get away, try again starts fresh', async () => {
    stubSpeech();
    try {
        const el = document.body.appendChild(document.createElement('div'));
        const api = initBotBattle(el, [], () => {}, { fast: true, readMsPerWord: 0, rng: mulberry32(16) });
        el.querySelectorAll('.bb-mission')[0].click();
        await api.ready;
        for (let i = 0; i < 3; i++) {
            const ord = api.battle.order;
            const wrong = o.missionBots(o.MISSIONS[0]).find(b => b.id !== ord.target).id;
            el.querySelector(`.bb-bot[data-bot="${wrong}"]`).dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
            el.querySelector('.bb-go').click();
            await sleep(15);
        }
        await settle(api, el);
        const end = el.querySelector('.bb-end');
        assert.ok(/got away/.test(end.textContent));
        assert.strictEqual(JSON.parse(localStorage.getItem('y1Battle')).missions[1].fails, 1);
        end.querySelector('#bb-again').click();
        await api.ready;
        assert.strictEqual(api.battle.shields, 3);
    } finally { unstubSpeech(); }
});

console.log(failures ? `\n${failures} test(s) failed` : '\nAll Bot Battle tests passed');
process.exit(failures ? 1 : 0);
