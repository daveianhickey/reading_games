// Bot Battle (Game 11) pure logic: missions, battle orders, checking an answer, shields, stars and
// the saved log. No DOM here, so the tests can play thousands of missions.
// Design: docs/bot-battle-design.md.

export const HEROES = { torch: 'Torch', clunk: 'Clunk', hook: 'Hook', airlift: 'Airlift' };
export const VERBS = ['zap', 'grab', 'stomp'];
export const VERB_ICONS = { zap: '⚡', grab: '🦾', stomp: '🦶' };
export const COLOURS = { red: '#e53935', blue: '#1e88e5', green: '#43a047' };
export const NAMES = ['Torch', 'Clunk', 'Hook', 'Airlift', 'Darkstorm'];
export const ORDERS_PER_MISSION = 5;
export const SHIELDS = 3;
export const SCANS = 2;
export const READ_MS_PER_WORD = 350;
const KEY = 'y1Battle';

// stage 1: he picks the bot; 2: + the action; 3: + the hero; 4: + two-sentence orders.
export const MISSIONS = [
    { id: 1, name: 'Scrap Yard Raid', stage: 1, colours: ['red', 'blue'], heroes: ['torch'] },
    { id: 2, name: 'Rail Attack', stage: 2, colours: ['red', 'blue'], heroes: ['torch'] },
    { id: 3, name: 'Dark Park', stage: 2, colours: ['red', 'blue', 'green'], heroes: ['torch'] },
    { id: 4, name: 'Oil Port', stage: 3, colours: ['red', 'blue', 'green'], heroes: ['torch', 'clunk', 'hook'] },
    { id: 5, name: 'Storm Tower', stage: 4, colours: ['red', 'blue', 'green'], heroes: ['torch', 'clunk', 'hook'], small: true },
    { id: 6, name: 'Final Battle', stage: 4, colours: ['red', 'blue', 'green'], heroes: ['torch', 'clunk', 'hook', 'airlift'], small: true }
];

const cap = s => s[0].toUpperCase() + s.slice(1);
const pickFrom = (list, rng) => list[Math.floor(rng() * list.length)];

// Every Storm Bot in a mission: one per colour and size.
export function missionBots(m) {
    return m.colours.flatMap(colour => ['big', 'little'].map(size => ({ colour, size, id: `${size}-${colour}` })));
}

// What he must choose in this mission (the rest is fixed).
export function choices(m) {
    return { hero: m.stage >= 3, verb: m.stage >= 2, target: true };
}

// Build the order text from parts. Each part is [text, slot] where slot names what the word decides.
function build(parts) {
    const words = [];
    for (const [text, slot] of parts) {
        for (const w of text.split(' ')) words.push({ text: w, slot: slot || null });
    }
    return { words, text: words.map(w => w.text).join(' ') };
}

// One order. prev: the order before (never the same answer twice running).
export function makeOrder(m, rng = Math.random, prev = null, { boss = false } = {}) {
    const ch = choices(m);
    for (let tries = 0; tries < 20; tries++) {
        const hero = ch.hero ? pickFrom(m.heroes, rng) : m.heroes[0];
        const verb = ch.verb ? pickFrom(VERBS, rng) : 'zap';
        const target = boss ? 'darkstorm' : pickFrom(missionBots(m), rng).id;
        if (prev && prev.hero === hero && prev.verb === verb && prev.target === target) continue;
        const H = HEROES[hero];
        let parts;
        if (boss) {
            if (m.stage >= 4) parts = [['Darkstorm is here!'], [`${H},`, ch.hero && 'hero'], [verb, 'verb'], ['him!']];
            else if (ch.hero) parts = [[`${H},`, 'hero'], [verb, 'verb'], ['Darkstorm!']];
            else parts = [[cap(verb), 'verb'], ['Darkstorm!']];
        } else {
            const [size, colour] = target.split('-');
            const sizeWord = size === 'little' && m.small && rng() < 0.5 ? 'small' : size;
            const bot = [[sizeWord, 'size'], [colour, 'colour'], ['bot']];
            const form = m.stage >= 4 ? Math.floor(rng() * 3) : m.stage === 3 ? 0 : -1;
            if (form === -1) parts = [[cap(verb), ch.verb && 'verb'], ['the'], ...bot.slice(0, 2), ['bot.']];
            else if (form === 0) parts = [[`${H},`, 'hero'], [verb, 'verb'], ['the'], ...bot.slice(0, 2), ['bot.']];
            else if (form === 1) parts = [[pickFrom(['Oh no!', 'Look out!', 'Quick!'], rng)], ['The'], ...bot.slice(0, 2), ['bot is bad.'], [`${H},`, 'hero'], [verb, 'verb'], ['it!']];
            else parts = [['Look at the'], ...bot.slice(0, 2), ['bot.'], [`${H},`, 'hero'], [verb, 'verb'], ['it!']];
        }
        return { hero, verb, target, boss, ...build(parts) };
    }
    throw new Error('could not make an order');
}

// Minimum time on screen before GO counts: long enough to read it.
export function readMs(order, perWord = READ_MS_PER_WORD) {
    return order.words.length * perWord;
}

// Which choices were wrong: [] when the whole order is right.
export function checkOrder(order, pick, m) {
    const ch = choices(m);
    const wrong = [];
    if (ch.hero && pick.hero !== order.hero) wrong.push('hero');
    if (ch.verb && pick.verb !== order.verb) wrong.push('verb');
    if (order.target !== 'darkstorm' && pick.target !== order.target) {
        const [ps, pc] = (pick.target || '-').split('-');
        const [os, oc] = order.target.split('-');
        if (ps !== os) wrong.push('size');
        if (pc !== oc) wrong.push('colour');
    }
    return wrong;
}

// Word indexes that decide a wrong slot (they glow as the hint, and are logged by position).
export function slotWords(order, slots) {
    return order.words.map((w, i) => (slots.includes(w.slot) ? i : -1)).filter(i => i >= 0);
}

// Where a word sits in a sentence: start (first third), middle or end.
export function place(index, length) {
    const k = length <= 1 ? 0 : index / (length - 1);
    return k < 0.34 ? 'start' : k > 0.66 ? 'end' : 'middle';
}

// One attempt at a mission: five orders and a boss order, three shields.
export function createBattle(m, rng = Math.random) {
    const battle = {
        mission: m,
        shields: SHIELDS,
        index: 0,
        total: ORDERS_PER_MISSION + (m.stage >= 2 ? 1 : 0),
        order: null,
        scans: SCANS,
        orderLog: [],
        helped: false,
        failed: false,
        done: false,
        current: null,
        next() {
            const boss = battle.index === ORDERS_PER_MISSION;
            battle.order = makeOrder(m, rng, battle.order, { boss });
            battle.scans = SCANS;
            battle.current = { tries: 0, wrongSlots: new Set(), scans: 0, started: Date.now() };
            return battle.order;
        },
        isBoss: () => battle.index === ORDERS_PER_MISSION,
        // Tap a word for help. Returns false when no scans are left.
        scan() {
            if (battle.scans <= 0) return false;
            battle.scans--;
            battle.current.scans++;
            battle.helped = true;
            return true;
        },
        // Press GO with a choice. Returns { ok, wrong }.
        answer(pick, now = Date.now()) {
            const wrong = checkOrder(battle.order, pick, m);
            battle.current.tries++;
            if (wrong.length) {
                wrong.forEach(s => battle.current.wrongSlots.add(s));
                battle.shields--;
                if (battle.shields <= 0) battle.failed = true;
                return { ok: false, wrong };
            }
            const o = battle.order;
            const slots = [...battle.current.wrongSlots];
            battle.orderLog.push({
                m: m.id, words: o.words.length, firstTry: battle.current.tries === 1, wrong: slots,
                places: slotWords(o, slots).map(i => place(i, o.words.length)),
                scans: battle.current.scans, ms: Math.max(0, now - battle.current.started), t: now
            });
            battle.index++;
            if (battle.index >= battle.total) battle.done = true;
            return { ok: true, wrong: [] };
        },
        stars() {
            const lost = SHIELDS - battle.shields;
            if (lost === 0 && !battle.helped) return 3;
            return lost <= 1 ? 2 : 1;
        }
    };
    return battle;
}

// ---------- Saved progress (y1Battle: backed up with every other y1 key) ----------

export function loadBattle() {
    try {
        const s = JSON.parse(localStorage.getItem(KEY));
        if (s && typeof s === 'object') return { missions: s.missions || {}, log: s.log || [] };
    } catch (e) { /* fall through */ }
    return { missions: {}, log: [] };
}

export function saveBattle(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

export function isMissionUnlocked(state, i) {
    return i === 0 || Boolean(state.missions[MISSIONS[i - 1].id]?.wins);
}

export function recordMission(state, battle) {
    const id = battle.mission.id;
    const rec = state.missions[id] || { stars: 0, wins: 0, fails: 0 };
    if (battle.done) { rec.wins++; rec.stars = Math.max(rec.stars, battle.stars()); } else rec.fails++;
    state.missions[id] = rec;
    state.log = [...state.log, ...battle.orderLog].slice(-200);
    return state;
}

// The grown-up summary of the log (design §6).
export function summary(log) {
    const n = log.length;
    const first = log.filter(o => o.firstTry).length;
    const kinds = { hero: 0, verb: 0, colour: 0, size: 0 };
    const places = { start: 0, middle: 0, end: 0 };
    log.forEach(o => { o.wrong.forEach(k => { kinds[k] = (kinds[k] || 0) + 1; }); o.places.forEach(p => { places[p]++; }); });
    const avgSec = n ? log.reduce((s, o) => s + o.ms, 0) / n / 1000 : 0;
    const scans = log.filter(o => o.scans).length;
    return { orders: n, firstTry: n ? Math.round((first / n) * 100) : 0, kinds, places, avgSec: Math.round(avgSec * 10) / 10, scanned: scans };
}
