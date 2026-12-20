// Game 11: "Bot Battle" — read a battle order and carry it out: the Robot Crew (transforming
// robots: robot mode <-> vehicle mode) against Darkstorm and his Storm Bots.
// Sentence reading: the order is never spoken before he acts, every word decides something, and
// guessing runs out of shields. Pure logic: orders.js. Design: docs/bot-battle-design.md.
import { createShell, say, sfx, wiggle, glow, animate, unlockSticker } from '../../phonics/engine.js';
import { createStage, svgEl } from './scene-kit.js';
import { robotSVG } from '../../stories/robots.js';
import {
    MISSIONS, HEROES, VERBS, VERB_ICONS, COLOURS, SHIELDS, SCANS, READ_MS_PER_WORD,
    missionBots, choices, createBattle, readMs, slotWords, loadBattle, saveBattle,
    isMissionUnlocked, recordMission, summary
} from './orders.js';

const GROUND = 282;
const DARKSTORM_X = 640;

const CSS = `
    .y1-theme-battle { background: radial-gradient(ellipse at 50% 0%, #3b1f5c 0%, #160c2a 55%, #07040f 100%); color: #fff; }
    .y1-theme-battle .y1-practising { display: none; }
    .y1-theme-battle .y1-stage { display: flex; flex-direction: column; }
    .bb { display: flex; flex-direction: column; gap: 0.6rem; flex: 1; }
    .bb-hud { display: flex; justify-content: space-between; align-items: center; font-size: 1.8rem; padding: 0 0.4rem; }
    .bb-shield.off { filter: grayscale(1) brightness(0.4); }
    .bb-scans { font-size: 1.3rem; font-weight: 800; opacity: 0.9; }
    .bb-scan.off { opacity: 0.25; }
    .bb-order { position: relative; display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0.3rem 0.55rem;
        padding: 0.9rem 1rem 0.8rem; border-radius: 18px; background: linear-gradient(#1d2b3a, #0d151e); border: 4px solid #00e5ff;
        box-shadow: 0 0 22px rgba(0,229,255,0.35), inset 0 0 18px rgba(0,229,255,0.15); min-height: 4.2rem; }
    .bb-order.boss { border-color: #b388ff; box-shadow: 0 0 26px rgba(179,136,255,0.55), inset 0 0 18px rgba(179,136,255,0.2); }
    .bb-tag { position: absolute; top: -0.85rem; left: 1rem; background: #00e5ff; color: #04121a; font-weight: 900; font-size: 0.8rem;
        letter-spacing: 0.15em; padding: 0.1rem 0.6rem; border-radius: 8px; }
    .bb-order.boss .bb-tag { background: #b388ff; }
    .bb-word { font-family: 'Andika', inherit; font-size: clamp(1.7rem, 5.6vw, 2.7rem); font-weight: 800; color: #fff; background: none;
        border: none; border-bottom: 3px dotted rgba(255,255,255,0.25); padding: 0 0.1rem; cursor: pointer; line-height: 1.25; }
    .bb-word.hint { color: #ffe66d; border-bottom-color: #ffe66d; text-shadow: 0 0 12px rgba(255,230,109,0.9); }
    .bb-scene { position: relative; flex: 1; min-height: 250px; border-radius: 18px; }
    .bb-scene .bb-hero, .bb-scene .bb-bot, .bb-scene .bb-boss { cursor: pointer; }
    .bb-scene .bb-sel { opacity: 0; transition: opacity 0.15s; }
    .bb-scene .on > .bb-sel { opacity: 1; }
    .bb-scene .bb-bot.gone { pointer-events: none; }
    .bb-scene .bb-blink { animation: bbBlink 0.9s steps(2, start) infinite; }
    @keyframes bbBlink { to { opacity: 0.3; } }
    .bb-controls { display: flex; justify-content: center; align-items: center; gap: 0.8rem; flex-wrap: wrap; }
    .bb-verb { width: 84px; height: 84px; border-radius: 20px; border: 4px solid #546e7a; background: #263238; font-size: 2.6rem; cursor: pointer;
        box-shadow: 0 6px 0 #0b1114; }
    .bb-verb.on { border-color: #ffe66d; background: #37474f; box-shadow: 0 6px 0 #0b1114, 0 0 18px #ffe66d; transform: translateY(-3px); }
    .bb-go { position: relative; overflow: hidden; min-width: 150px; height: 84px; border-radius: 42px; border: 4px solid #ff7043; background: #4e1d10;
        color: #fff; font-size: 2rem; font-weight: 900; cursor: pointer; box-shadow: 0 6px 0 #1a0904; font-family: inherit; }
    .bb-go span { position: relative; z-index: 1; }
    .bb-charge { position: absolute; left: 0; top: 0; bottom: 0; width: 0%; background: linear-gradient(90deg, #ff7043, #ffb300); z-index: 0; }
    .bb-go.ready { border-color: #ffe66d; box-shadow: 0 6px 0 #1a0904, 0 0 22px #ffb300; }
    .bb-end, .bb-panel { position: absolute; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center; background: rgba(5,3,12,0.7); }
    .bb-card { background: #fff; color: #2f3542; border-radius: 28px; padding: 1.6rem 2rem; text-align: center; max-width: 92%; box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
    .bb-card h2 { margin: 0.3rem 0 0.6rem; color: #c0392b; font-size: 2rem; }
    .bb-card .bb-stars { font-size: 3rem; color: #f1c40f; letter-spacing: 0.2em; }
    .bb-card .bb-sticker { font-size: 1.3rem; font-weight: 800; color: #8e44ad; }
    .bb-card .bb-sticker span { font-size: 3rem; }
    .bb-card .bb-btns { display: flex; gap: 0.8rem; justify-content: center; flex-wrap: wrap; margin-top: 1rem; }
    .bb-card .btn { font-size: 1.3rem; padding: 0.8rem 1.5rem; }
    .bb-trophy { width: 160px; height: 130px; margin: 0 auto; }

    /* Mission screen */
    .bb-missions { min-height: calc(100vh - 4rem); border-radius: 28px; padding: 1rem; color: #fff;
        background: radial-gradient(ellipse at 50% 0%, #3b1f5c 0%, #160c2a 55%, #07040f 100%); }
    .bb-missions header { display: flex; align-items: center; gap: 1rem; }
    .bb-missions h1 { flex: 1; margin: 0; font-size: clamp(1.8rem, 6vw, 2.8rem); color: #ffe66d; text-shadow: 0 0 18px rgba(255,179,0,0.7); }
    .bb-back { width: 64px; height: 64px; border-radius: 50%; border: none; font-size: 1.8rem; background: #fff; cursor: pointer; font-weight: 800; }
    .bb-cast { display: flex; justify-content: center; align-items: flex-end; gap: 0.5rem; height: 130px; margin: 0.5rem 0; }
    .bb-cast > div { width: 110px; height: 120px; }
    .bb-cast .vs { width: auto; height: auto; font-size: 2rem; font-weight: 900; color: #ff5252; align-self: center; }
    .bb-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 1rem; }
    .bb-mission { border-radius: 20px; border: 4px solid #00e5ff; background: linear-gradient(#1d2b3a, #0d151e); color: #fff; padding: 1rem;
        font-family: inherit; cursor: pointer; text-align: left; box-shadow: 0 6px 0 #04080c; }
    .bb-mission:disabled { border-color: #455a64; opacity: 0.55; cursor: default; }
    .bb-mission .n { font-size: 0.9rem; font-weight: 900; letter-spacing: 0.15em; color: #00e5ff; }
    .bb-mission .t { display: block; font-size: 1.5rem; font-weight: 800; margin: 0.2rem 0; }
    .bb-mission .s { font-size: 1.5rem; color: #f1c40f; }
    .bb-grown { margin-top: 1.5rem; background: rgba(255,255,255,0.08); border-radius: 16px; padding: 0.8rem 1rem; font-weight: 600; }
    .bb-grown summary { cursor: pointer; font-weight: 800; }
    .bb-grown table { border-collapse: collapse; margin-top: 0.5rem; }
    .bb-grown td { padding: 0.15rem 0.8rem 0.15rem 0; }
    @media (max-width: 600px) { .bb-verb { width: 66px; height: 66px; font-size: 2rem; } .bb-go { height: 66px; min-width: 120px; } }
    @media (prefers-reduced-motion: reduce) { .bb-scene .bb-blink { animation: none; } }
`;

function ensureStyles() {
    if (document.getElementById('bb-styles')) return;
    const style = document.createElement('style');
    style.id = 'bb-styles';
    style.textContent = CSS;
    document.head.appendChild(style);
}

// ---------- Art ----------

// A Storm Bot, feet at y = 0, about 128 tall at scale 1. Our own villain design.
export function stormBotArt(colour) {
    const main = COLOURS[colour];
    const dark = '#2a1240', ink = '#120820';
    return `
        <path d="M-22 -104 L-40 -134 L-10 -108Z" fill="${dark}" stroke="#b388ff" stroke-width="2"/>
        <path d="M22 -104 L40 -134 L10 -108Z" fill="${dark}" stroke="#b388ff" stroke-width="2"/>
        <rect x="-15" y="-32" width="12" height="30" rx="3" fill="${dark}"/><rect x="3" y="-32" width="12" height="30" rx="3" fill="${dark}"/>
        <rect x="-21" y="-6" width="19" height="8" rx="3" fill="${ink}"/><rect x="2" y="-6" width="19" height="8" rx="3" fill="${ink}"/>
        <rect x="-48" y="-74" width="13" height="38" rx="6" fill="${dark}"/><rect x="35" y="-74" width="13" height="38" rx="6" fill="${dark}"/>
        <path d="M-50 -38 l-4 10 l7 -4 l2 8 l4 -9 l5 5 l-2 -12z" fill="#b388ff"/><path d="M50 -38 l4 10 l-7 -4 l-2 8 l-4 -9 l-5 5 l2 -12z" fill="#b388ff"/>
        <rect x="-36" y="-80" width="72" height="52" rx="13" fill="${main}" stroke="${ink}" stroke-width="3"/>
        <path d="M-36 -62 H36" stroke="${ink}" stroke-width="2" opacity="0.4"/>
        <path d="M2 -74 L-10 -54 L-1 -54 L-6 -36 L10 -58 L1 -58 L6 -74Z" fill="#ffeb3b" stroke="${ink}" stroke-width="1.5"/>
        <rect x="-8" y="-88" width="16" height="10" fill="${dark}"/>
        <rect x="-28" y="-118" width="56" height="34" rx="9" fill="${main}" stroke="${ink}" stroke-width="3"/>
        <rect x="-22" y="-110" width="44" height="16" rx="6" fill="${ink}"/>
        <path d="M-18 -107 L-4 -102 L-5 -97 L-18 -99Z" fill="#ff1744"/><path d="M18 -107 L4 -102 L5 -97 L18 -99Z" fill="#ff1744"/>
        <line x1="0" y1="-118" x2="0" y2="-130" stroke="${ink}" stroke-width="3"/><circle cx="0" cy="-133" r="4.5" fill="#ffeb3b" class="bb-blink"/>`;
}

// A cast robot as a nested <svg>, bottom-centre at (0, 0) of its group.
function castSVG(id, mode, h) {
    const vehicle = mode === 'vehicle';
    const ratio = vehicle ? 320 / 190 : 280 / 276;
    const hh = vehicle ? h * 0.62 : h;
    const w = hh * ratio;
    return robotSVG(id, { mode, title: false })
        .replace('<svg ', `<svg x="${(-w / 2).toFixed(1)}" y="${(-hh).toFixed(1)}" width="${w.toFixed(1)}" height="${hh.toFixed(1)}" style="width:${w.toFixed(1)}px;height:${hh.toFixed(1)}px;overflow:visible" `);
}

const selRing = (w, h) => `<g class="bb-sel"><ellipse cx="0" cy="2" rx="${w}" ry="10" fill="none" stroke="#ffe66d" stroke-width="4" filter="url(#sk-glow)"/>
    <path d="M${-w} ${-h} h14 M${-w} ${-h} v14 M${w} ${-h} h-14 M${w} ${-h} v14" stroke="#ffe66d" stroke-width="4" stroke-linecap="round" filter="url(#sk-glow)"/></g>`;

function backdrop() {
    const towers = [[20, 120, 60], [95, 80, 40], [150, 140, 70], [470, 100, 50], [540, 150, 80], [640, 90, 45], [700, 130, 70], [780, 110, 60]];
    return `
        <defs><linearGradient id="bb-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140a26"/><stop offset=".6" stop-color="#3d1d4f"/><stop offset="1" stop-color="#a3402a"/></linearGradient>
        <linearGradient id="bb-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#37474f"/><stop offset="1" stop-color="#101619"/></linearGradient></defs>
        <rect x="-600" y="-400" width="2000" height="1100" fill="url(#bb-sky)"/>
        <circle cx="620" cy="70" r="34" fill="#ffccbc" opacity="0.18"/>
        ${towers.map(([x, h, w]) => `<rect x="${x}" y="${GROUND - h}" width="${w}" height="${h}" fill="#1b1030"/>${Array.from({ length: Math.floor(h / 26) }, (_, k) =>
            `<rect x="${x + 8}" y="${GROUND - h + 10 + k * 26}" width="${w - 16}" height="6" fill="#ffb74d" opacity="${0.15 + (k % 3) * 0.12}"/>`).join('')}`).join('')}
        <rect x="-600" y="${GROUND}" width="2000" height="400" fill="url(#bb-floor)"/>
        <path d="M-600 ${GROUND} H1400" stroke="#00e5ff" stroke-width="3" opacity="0.6"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<path d="M${k * 110} ${GROUND + 4} l-30 40" stroke="#263238" stroke-width="3"/>`).join('')}`;
}

// Hero x positions (left) and Storm Bot slots (right).
function heroXs(n) {
    return { 1: [170], 2: [120, 240], 3: [75, 185, 295], 4: [55, 140, 225, 310] }[n];
}
function botXs(n) {
    const left = 428, right = 778;
    return Array.from({ length: n }, (_, i) => left + ((right - left) * i) / (n - 1));
}

// ---------- The game ----------

export function initBotBattle(container, words, onBack, opts = {}) {
    ensureStyles();
    const rng = opts.rng || Math.random;
    const speed = opts.fast ? 0 : 1;
    const perWord = opts.readMsPerWord ?? READ_MS_PER_WORD;
    const api = { battle: null, showMissions, startMission };
    showMissions();
    return api;

    function showMissions() {
        const state = loadBattle();
        const s = summary(state.log);
        container.innerHTML = `
            <div class="bb-missions">
                <header><button class="bb-back" aria-label="Back to games">←</button><h1>Bot Battle</h1></header>
                <div class="bb-cast" aria-hidden="true">
                    <div>${robotSVG('torch', { title: false })}</div><div>${robotSVG('hook', { title: false })}</div>
                    <div class="vs">VS</div><div>${robotSVG('darkstorm', { title: false })}</div>
                </div>
                <p style="text-align:center;font-weight:800;font-size:1.2rem;margin:0 0 1rem;">Read the battle orders. Beat Darkstorm's Storm Bots!</p>
                <div class="bb-grid">
                    ${MISSIONS.map((m, i) => {
                        const rec = state.missions[m.id];
                        const open = isMissionUnlocked(state, i);
                        const stars = rec?.stars || 0;
                        return `<button class="bb-mission" data-i="${i}" ${open ? '' : 'disabled'}>
                            <span class="n">MISSION ${m.id}</span><span class="t">${open ? m.name : '🔒 Locked'}</span>
                            <span class="s" aria-label="${stars} stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</span></button>`;
                    }).join('')}
                </div>
                <details class="bb-grown">
                    <summary>Grown-ups: how is reading going?</summary>
                    ${s.orders ? `<p>Last ${s.orders} orders: <strong>${s.firstTry}%</strong> right first time, about ${s.avgSec} s each, word help on ${s.scanned}.</p>
                    <table><tr><td>Wrong words by kind:</td><td>robot name ${s.kinds.hero}</td><td>action ${s.kinds.verb}</td><td>colour ${s.kinds.colour}</td><td>size ${s.kinds.size}</td></tr>
                    <tr><td>Wrong words by place:</td><td>start ${s.places.start}</td><td>middle ${s.places.middle}</td><td>end ${s.places.end}</td></tr></table>
                    <p>Mostly at the end: holding the sentence is the hard part. Mostly one kind: practise those words. See docs/bot-battle-design.md §6.</p>`
                    : '<p>No orders read yet.</p>'}
                </details>
            </div>`;
        container.querySelector('.bb-back').addEventListener('click', onBack);
        container.querySelectorAll('.bb-mission:not([disabled])').forEach(b => b.addEventListener('click', () => startMission(Number(b.dataset.i))));
    }

    function startMission(mi) {
        const m = MISSIONS[mi];
        const ch = choices(m);
        const battle = createBattle(m, rng);
        api.battle = battle;
        let busy = true;
        let shownAt = 0;
        let pick = {};

        const shell = createShell(container, {
            theme: 'battle', title: `Mission ${m.id}: ${m.name}`, goal: battle.total, onBack: showMissions,
            onSpeak: () => say(howTo())
        });
        const later = ms => shell.wait(ms * speed);

        shell.stage.innerHTML = `
            <div class="bb">
                <div class="bb-hud">
                    <span class="bb-shields" aria-label="Shields">${Array.from({ length: SHIELDS }, () => '<span class="bb-shield">🛡️</span>').join('')}</span>
                    <span class="bb-scans" aria-label="Word scans">Help: ${Array.from({ length: SCANS }, () => '<span class="bb-scan">🔍</span>').join('')}</span>
                </div>
                <div class="bb-order" role="group" aria-label="Battle order"><span class="bb-tag">ORDER</span></div>
                <div class="bb-scene"></div>
                <div class="bb-controls">
                    ${ch.verb ? VERBS.map(v => `<button class="bb-verb" data-verb="${v}" aria-label="${v}">${VERB_ICONS[v]}</button>`).join('') : ''}
                    <button class="bb-go" aria-label="Go"><i class="bb-charge"></i><span>GO!</span></button>
                </div>
            </div>`;
        const root = shell.stage.querySelector('.bb');
        const orderEl = root.querySelector('.bb-order');
        const goBtn = root.querySelector('.bb-go');
        const chargeEl = root.querySelector('.bb-charge');

        // ---- Scene ----
        const heroIds = m.heroes;
        const hx = heroXs(heroIds.length);
        const heroH = heroIds.length >= 4 ? 96 : 112;
        const bots = missionBots(m);
        const slots = botXs(bots.length);
        const order = bots.map((_, i) => i).sort(() => rng() - 0.5);
        const botX = Object.fromEntries(bots.map((b, i) => [b.id, slots[order[i]]]));
        const heroX = Object.fromEntries(heroIds.map((h, i) => [h, hx[i]]));
        const actors = `
            ${heroIds.map(h => `<g class="bb-hero" data-hero="${h}" transform="translate(${heroX[h]},${GROUND})" tabindex="0" role="button" aria-label="${HEROES[h]}">
                ${selRing(heroH * 0.45, heroH + 8)}<g class="bb-move"><g class="bb-body">${castSVG(h, 'vehicle', heroH)}</g></g></g>`).join('')}
            ${bots.map(b => `<g class="bb-bot" data-bot="${b.id}" transform="translate(${botX[b.id]},${GROUND})" tabindex="0" role="button" aria-label="${b.size} ${b.colour} Storm Bot">
                ${selRing(b.size === 'big' ? 34 : 22, b.size === 'big' ? 140 : 90)}<g class="bb-move"><g transform="scale(${b.size === 'big' ? 1 : 0.62})">${stormBotArt(b.colour)}</g></g></g>`).join('')}
            <g class="bb-boss" transform="translate(${DARKSTORM_X},${GROUND})" aria-label="Darkstorm" style="display:none"><g class="bb-move"><g class="bb-body">${castSVG('darkstorm', 'robot', 200)}</g></g></g>`;
        const stage = createStage(root.querySelector('.bb-scene'), shell, { backdrop: backdrop(), actors });
        // Frame the fighters (the sky above them is mostly empty).
        const CLOSE = { x: 15, y: 105, w: 785, h: 195 };
        stage.camera(CLOSE, 0);
        stage.embers(16, { area: { x: 0, y: GROUND, w: 800 }, colors: ['#ff7043', '#ffb300', '#b388ff'], rise: 160 });
        const heroEl = h => stage.$(`.bb-hero[data-hero="${h}"]`);
        const botEl = id => stage.$(`.bb-bot[data-bot="${id}"]`);
        const bossEl = stage.$('.bb-boss');
        const move = el => el.querySelector('.bb-move');

        // ---- Choosing ----
        function select(kind, value) {
            if (busy) return;
            if (kind === 'hero' && !ch.hero) return;
            if (kind === 'target' && battle.order?.boss) return;
            pick[kind] = value;
            sfx.flip();
            refreshSelection();
        }
        function refreshSelection() {
            stage.svg.querySelectorAll('.bb-hero').forEach(g => g.classList.toggle('on', ch.hero && g.dataset.hero === pick.hero));
            stage.svg.querySelectorAll('.bb-bot').forEach(g => g.classList.toggle('on', g.dataset.bot === pick.target));
            root.querySelectorAll('.bb-verb').forEach(b => b.classList.toggle('on', b.dataset.verb === pick.verb));
        }
        const activate = (el, fn) => {
            el.addEventListener('click', fn);
            el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } });
        };
        stage.svg.querySelectorAll('.bb-hero').forEach(g => activate(g, () => select('hero', g.dataset.hero)));
        stage.svg.querySelectorAll('.bb-bot').forEach(g => activate(g, () => select('target', g.dataset.bot)));
        root.querySelectorAll('.bb-verb').forEach(b => b.addEventListener('click', () => select('verb', b.dataset.verb)));
        goBtn.addEventListener('click', go);

        function howTo() {
            const parts = [ch.hero && 'the robot', ch.verb && 'the action', !battle.order?.boss && 'the Storm Bot'].filter(Boolean);
            return `Read the order. Tap ${parts.join(', ')}. Then press GO!`;
        }

        // ---- The order card ----
        function showOrder() {
            const o = battle.next();
            pick = { hero: ch.hero ? null : heroIds[0], verb: ch.verb ? null : 'zap', target: o.boss ? 'darkstorm' : null };
            refreshSelection();
            orderEl.classList.toggle('boss', o.boss);
            orderEl.innerHTML = `<span class="bb-tag">${o.boss ? 'BOSS ORDER' : `ORDER ${battle.index + 1}`}</span>` +
                o.words.map((w, i) => `<button class="bb-word" data-i="${i}">${w.text}</button>`).join('');
            orderEl.querySelectorAll('.bb-word').forEach(b => b.addEventListener('click', () => scanWord(b)));
            updateHud();
            shell.prompt.textContent = 'Read the order!';
            shownAt = Date.now();
            charge(readMs(o, perWord));
            busy = false;
            shell.setHint(() => {
                shell.prompt.textContent = 'One word at a time. Tap a word for help.';
                glow(orderEl);
            }, 14000);
        }
        function charge(ms) {
            goBtn.classList.remove('ready');
            chargeEl.style.width = '0%';
            if (ms <= 0) { chargeEl.style.width = '100%'; goBtn.classList.add('ready'); return; }
            animate(chargeEl, [{ width: '0%' }, { width: '100%' }], { duration: ms, easing: 'linear' });
            shell.later(() => { chargeEl.style.width = '100%'; goBtn.classList.add('ready'); }, ms);
        }
        function scanWord(btn) {
            if (busy) return;
            const word = btn.textContent.replace(/[^A-Za-z']/g, '');
            if (battle.scan()) { say(word, { rate: 0.75 }); updateHud(); }
            else { wiggle(btn); say('No more help. You can do it!'); }
        }
        function updateHud() {
            root.querySelectorAll('.bb-shield').forEach((s, i) => s.classList.toggle('off', i >= battle.shields));
            root.querySelectorAll('.bb-scan').forEach((s, i) => s.classList.toggle('off', i >= battle.scans));
        }

        // ---- GO ----
        async function go() {
            if (busy) return;
            if (Date.now() - shownAt < readMs(battle.order, perWord)) {
                wiggle(goBtn);
                shell.prompt.textContent = 'Read the order first!';
                say('Read the order first!');
                return;
            }
            const missing = [ch.hero && !pick.hero && 'hero', ch.verb && !pick.verb && 'verb', !pick.target && 'target'].filter(Boolean);
            if (missing.length) {
                const what = missing[0];
                const text = { hero: 'Tap a robot!', verb: 'Pick an action!', target: 'Tap a Storm Bot!' }[what];
                shell.prompt.textContent = text;
                say(text);
                if (what === 'hero') heroIds.forEach(h => glow(heroEl(h)));
                if (what === 'verb') root.querySelectorAll('.bb-verb').forEach(glow);
                if (what === 'target') bots.forEach(b => glow(botEl(b.id)));
                return;
            }
            busy = true;
            shell.clearHint();
            const o = battle.order;
            const result = battle.answer(pick);
            if (!result.ok) return wrongAnswer(o, result.wrong);
            sfx.powerUp();
            shell.prompt.textContent = o.text;
            say(o.text);
            await later(600);
            await perform(pick.hero, o.verb, o.target);
            shell.setProgress(battle.index);
            if (battle.done) return finale();
            if (battle.isBoss()) await bossArrives();
            showOrder();
        }

        async function wrongAnswer(o, wrong) {
            sfx.boing();
            say('Beep! Check the order.');
            shell.prompt.textContent = 'Beep! Check the order.';
            updateHud();
            const shield = root.querySelectorAll('.bb-shield')[battle.shields];
            if (shield) animate(shield, [{ transform: 'scale(1.6)' }, { transform: 'scale(1)' }], 400);
            animate(move(heroEl(pick.hero)), [{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300, fill: 'none' });
            // The words he got wrong glow; only those choices are cleared.
            const idx = slotWords(o, wrong);
            orderEl.querySelectorAll('.bb-word').forEach((b, i) => b.classList.toggle('hint', idx.includes(i)));
            if (wrong.includes('hero')) pick.hero = null;
            if (wrong.includes('verb')) pick.verb = null;
            if (wrong.includes('size') || wrong.includes('colour')) pick.target = null;
            refreshSelection();
            if (battle.failed) {
                await later(900);
                return failed();
            }
            await later(500);
            busy = false;
        }

        // ---- Actions ----
        async function perform(hero, verb, target) {
            const h = heroEl(hero);
            const x0 = heroX[hero];
            const isBoss = target === 'darkstorm';
            const tx = isBoss ? DARKSTORM_X : botX[target];
            const tEl = isBoss ? bossEl : botEl(target);
            const dx = tx - x0 - (isBoss ? 90 : 55);
            if (verb === 'zap') {
                sfx.laser();
                animate(move(h), [{ transform: 'translateX(0)' }, { transform: 'translateX(-10px)' }, { transform: 'translateX(0)' }], { duration: 300, fill: 'none' });
                await stage.bolt(x0 + 30, GROUND - heroH * 0.62, tx, GROUND - (isBoss ? 110 : 60), { color: '#fffde7', glow: '#ff5252', width: 6 });
                sfx.zap();
                stage.flash('#ffecb3', 400, 0.45);
            } else if (verb === 'grab') {
                sfx.whoosh();
                await animate(move(h), [{ transform: 'translateX(0)' }, { transform: `translateX(${dx}px)` }], { duration: 380 * speed || 1, easing: 'ease-in' });
                sfx.clank();
            } else {
                sfx.jump();
                await animate(move(h), [{ transform: 'translate(0,0)' }, { transform: `translate(${dx * 0.5}px,-160px)` }, { transform: `translate(${dx}px,-70px)` }], { duration: 520 * speed || 1, easing: 'ease-in' });
                sfx.slam();
                stage.shake(12);
            }
            if (isBoss) await hitBoss(verb);
            else await defeat(target, verb);
            if (verb !== 'zap') {
                const from = verb === 'grab' ? `translateX(${dx}px)` : `translate(${dx}px,-70px)`;
                await animate(move(h), [{ transform: from }, { transform: 'translate(0,0)' }], { duration: 450 * speed || 1, easing: 'ease-out' });
            }
        }

        async function defeat(id, verb) {
            const el = botEl(id);
            const x = botX[id];
            const colour = id.split('-')[1];
            el.classList.add('gone');
            if (verb === 'grab') {
                await animate(move(el), [{ transform: 'translate(0,0) rotate(0deg)' }, { transform: 'translate(10px,-90px) rotate(-25deg)', offset: 0.35 }, { transform: 'translate(420px,-320px) rotate(-260deg)', opacity: 0 }], { duration: 900 * speed || 1, easing: 'ease-in' });
            } else {
                stage.shards(x, GROUND - 50, { count: 10, fill: COLOURS[colour], stroke: '#ffeb3b', spread: 140 });
                await animate(move(el), [{ transform: 'scale(1,1)', opacity: 1 }, { transform: verb === 'stomp' ? 'scale(1.3,0.15)' : 'scale(0.9,0.9) translateY(10px)', opacity: 0 }], { duration: 500 * speed || 1 });
            }
            stage.burstAtPoint(x, GROUND - 40, { chars: ['🔩', '⚙️'], count: 6 });
            await later(250);
            // Reinforcements beam in, so there are always as many Storm Bots to choose from.
            const beam = svgEl('rect', { x: x - 22, y: -400, width: 44, height: 400 + GROUND, fill: '#b388ff', opacity: 0.5, filter: 'url(#sk-glow)' }, stage.fx);
            sfx.charge();
            await animate(move(el), [{ transform: 'translateY(-260px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 450 * speed || 1, easing: 'ease-out' });
            await animate(beam, [{ opacity: 0.5 }, { opacity: 0 }], { duration: 300 * speed || 1 });
            beam.remove();
            el.classList.remove('gone');
        }

        async function hitBoss(verb) {
            sfx.thunder();
            stage.shake(16, 600);
            stage.flash('#e1bee7', 500, 0.6);
            await animate(move(bossEl), [{ transform: 'translateX(0) rotate(0deg)' }, { transform: `translateX(${verb === 'grab' ? 40 : 20}px) rotate(8deg)` }, { transform: 'translateX(0) rotate(0deg)' }], { duration: 500 * speed || 1, fill: 'none' });
        }

        // ---- Big moments ----
        async function rollOut() {
            shell.prompt.textContent = 'Robot Crew, roll out!';
            sfx.whoosh();
            await Promise.all(heroIds.map((h, i) => animate(move(heroEl(h)), [{ transform: 'translateX(-520px)' }, { transform: 'translateX(0)' }], { duration: (900 + i * 150) * speed || 1, easing: 'cubic-bezier(.2,.8,.3,1)' })));
            await later(300);
            shell.prompt.textContent = 'Robot Crew, transform!';
            say('Robot Crew, transform!');
            sfx.charge();
            await later(700);
            await transform('robot');
            // Storm Bots beam in.
            for (const b of bots) {
                const el = botEl(b.id);
                sfx.spark();
                animate(move(el), [{ transform: 'translateY(-300px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 450 * speed || 1, easing: 'ease-out' });
                await later(140);
            }
            await later(400);
        }
        async function transform(mode) {
            stage.flash('#80deea', 450, 0.55);
            sfx.clank();
            heroIds.forEach(h => {
                const body = heroEl(h).querySelector('.bb-body');
                body.innerHTML = castSVG(h, mode, heroH);
                animate(body, [{ transform: 'scale(1.2, 0.6)' }, { transform: 'scale(0.9, 1.15)' }, { transform: 'scale(1, 1)' }], { duration: 450, fill: 'none' });
            });
            stage.burstAtPoint(200, GROUND - 60, { chars: ['⚙️', '✨'], count: 12 });
            await later(500);
        }
        async function bossArrives() {
            busy = true;
            shell.prompt.textContent = 'Darkstorm is coming!';
            // The Storm Bots fall back; Darkstorm lands.
            await Promise.all(bots.map(b => animate(move(botEl(b.id)), [{ transform: 'translateX(0)', opacity: 1 }, { transform: 'translateX(220px)', opacity: 0 }], { duration: 600 * speed || 1 })));
            bots.forEach(b => { botEl(b.id).style.display = 'none'; });
            bossEl.style.display = '';
            stage.camera({ x: 0, y: 40, w: 800, h: 260 }, 600 * speed);
            sfx.thunder();
            stage.bolt(DARKSTORM_X - 60, -60, DARKSTORM_X, GROUND - 150, { color: '#f3e5f5', glow: '#b388ff', width: 7 });
            await animate(move(bossEl), [{ transform: 'translateY(-420px)' }, { transform: 'translateY(0)' }], { duration: 600 * speed || 1, easing: 'ease-in' });
            sfx.slam();
            stage.shake(18, 600);
            stage.ring(DARKSTORM_X, GROUND, { color: '#b388ff', r: 160 });
            say('Darkstorm is here!');
            await later(1100);
        }
        async function finale() {
            busy = true;
            if (!m.stage || m.stage < 2) {
                // Mission 1: no boss order yet, Torch beats Darkstorm in a cut-scene.
                await bossArrives();
                say('Torch, zap Darkstorm!');
                await later(800);
                await perform(heroIds[0], 'zap', 'darkstorm');
            }
            shell.prompt.textContent = 'I will be back!';
            say('Grr! I will be back!', { rate: 0.8 });
            const body = bossEl.querySelector('.bb-body');
            await later(600);
            stage.flash('#e1bee7', 400, 0.5);
            body.innerHTML = castSVG('darkstorm', 'vehicle', 200);
            sfx.whoosh();
            await animate(move(bossEl), [{ transform: 'translate(0,0)' }, { transform: 'translate(500px,-380px) rotate(-12deg)' }], { duration: 1100 * speed || 1, easing: 'ease-in' });
            shell.prompt.textContent = 'Mission complete!';
            await later(300);
            await transform('vehicle');
            sfx.whoosh();
            await Promise.all(heroIds.map((h, i) => animate(move(heroEl(h)), [{ transform: 'translateX(0)' }, { transform: 'translateX(900px)' }], { duration: (1000 + i * 120) * speed || 1, easing: 'ease-in' })));
            endScreen(true);
        }
        async function failed() {
            shell.prompt.textContent = 'The Storm Bots got away!';
            say('Oh no! The Storm Bots got away. Try again!');
            sfx.powerDown();
            endScreen(false);
        }

        function endScreen(won) {
            shell.clearHint();
            const state = recordMission(loadBattle(), battle);
            saveBattle(state);
            const stars = won ? battle.stars() : 0;
            let sticker = null;
            if (won && (stars === 3 || rng() < 0.35)) sticker = unlockSticker();
            if (won) { sfx.fanfare(); say(stars === 3 ? 'Three stars! Super reading!' : 'Mission complete!'); }
            const next = won && mi + 1 < MISSIONS.length ? mi + 1 : null;
            const el = document.createElement('div');
            el.className = 'bb-end';
            el.innerHTML = `<div class="bb-card">
                <div class="bb-trophy">${robotSVG(won ? heroIds[0] : 'darkstorm', { title: false })}</div>
                <h2>${won ? 'Mission complete!' : 'The Storm Bots got away!'}</h2>
                ${won ? `<div class="bb-stars" aria-label="${stars} stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
                    <p>${stars === 3 ? 'No shields lost and no help. Super reading!' : 'Read every order yourself, with no shields lost, for 3 stars.'}</p>`
                : '<p>Read each order slowly, one word at a time.</p>'}
                ${sticker ? `<div class="bb-sticker">New sticker! <span>${sticker}</span></div>` : ''}
                <div class="bb-btns">
                    ${next !== null ? '<button class="btn" id="bb-next">Next mission ▶</button>' : ''}
                    <button class="btn ${next !== null ? 'btn-secondary' : ''}" id="bb-again">${won ? 'Again' : 'Try again ▶'}</button>
                    <button class="btn btn-secondary" id="bb-missions">Missions</button>
                </div></div>`;
            shell.root.appendChild(el);
            el.querySelector('#bb-next')?.addEventListener('click', () => { shell.dispose(); startMission(next); });
            el.querySelector('#bb-again').addEventListener('click', () => { shell.dispose(); startMission(mi); });
            el.querySelector('#bb-missions').addEventListener('click', () => { shell.dispose(); showMissions(); });
        }

        api.ready = (async () => {
            await rollOut();
            if (!shell.alive) return;
            showOrder();
        })();
        return api;
    }
}
