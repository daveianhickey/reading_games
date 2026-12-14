// Game 8: "Bifrost Bridge" (Norse myths) — read and write wh, ph, ew, oe, au, ey words to light the
// rainbow bridge to Asgard. The read / write loop is the shared engine in read-write.js.
//
// Look: a storm at night over a chasm, golden Asgard on the far cliff. Animation style: THUNDER —
// sharp, sudden, high contrast. Each word calls down a lightning strike that lights a rune and one
// stretch of the rainbow bridge, and Thor strides on. At the end Mjölnir, his hammer, crashes out
// of the storm into his hand, then one of four endings plays.
import { createReadWriteGame, ROUNDS } from './read-write.js';
import { createStage, svgEl, quadPoint, trophy } from './scene-kit.js';
import { sfx, pick, animate, say } from '../../phonics/engine.js';

const SOUNDS = ['wh', 'ph', 'ew', 'oe', 'au', 'ey'];
export const DEFAULTS = ['w-whale', 'w-wheel', 'w-phone', 'w-photo', 'w-dolphin', 'w-stew', 'w-screw', 'w-toe', 'w-doe',
    'w-sauce', 'w-key', 'w-monkey', 'w-donkey', 'w-money', 'w-honey'];
const RAINBOW = ['#ff5252', '#ffab40', '#ffee58', '#69f0ae', '#40c4ff', '#b388ff'];
const ENDINGS = [
    { id: 'thunder', text: "Thor's hammer! Thunder BOOM!" },
    { id: 'ravens', text: "Odin's ravens fly in to say hello!" },
    { id: 'beam', text: 'The Bifrost beam blasts into the sky!' },
    { id: 'lights', text: 'The northern lights dance over Asgard!' }
];

// The bridge: a curve from the near cliff to Asgard's cliff.
const P0 = [150, 205], P1 = [400, 92], P2 = [650, 176];
const at = t => quadPoint(P0, P1, P2, t);
const BRIDGE = `M${P0} Q${P1} ${P2}`;
// Rune shapes (Elder Futhark style: straight strokes only), drawn around 0,0, about 24 tall.
const RUNES = [
    'M0 -12 L0 12 M0 -12 L8 -5 M0 -3 L8 4',          // fehu
    'M0 -12 L0 12 M0 -6 L7 0 L0 6',                  // thurisaz
    'M0 -12 L0 12 M-7 -5 L0 -12 L7 -5',              // tiwaz
    'M0 -12 L0 12 M-7 -12 L0 -4 L7 -12'              // algiz
];

// ---------- Art ----------

// Mjölnir: head centred on 0,0, handle down to y = 50.
export function hammerArt(glow = '#7fdbff') {
    const defs = `
        <linearGradient id="mj-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d5dde3"/><stop offset=".45" stop-color="#8395a3"/><stop offset="1" stop-color="#34404b"/></linearGradient>
        <linearGradient id="mj-face" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d6d7e"/><stop offset=".5" stop-color="#aeb6bf"/><stop offset="1" stop-color="#5d6d7e"/></linearGradient>`;
    const body = `
        <g class="mj">
            <path d="M-3 14 L3 14 L3.5 44 L-3.5 44 Z" fill="#5d4037" stroke="#2b1a12" stroke-width="1.5"/>
            <path d="M-3 18 L3 22 M-3 24 L3 28 M-3 30 L3 34 M-3 36 L3 40" stroke="#2b1a12" stroke-width="1.2"/>
            <circle cx="0" cy="47" r="4.5" fill="#d4ac0d" stroke="#7d6608" stroke-width="1.5"/>
            <path d="M0 51 C-6 60 6 64 4 56" fill="none" stroke="#5d4037" stroke-width="2"/>
            <path d="M-26 -12 L26 -12 L29 -8 L29 8 L26 12 L-26 12 L-29 8 L-29 -8 Z" fill="url(#mj-steel)" stroke="#1c2833" stroke-width="2.2"/>
            <rect x="-34" y="-9" width="6" height="18" rx="1.5" fill="url(#mj-face)" stroke="#1c2833" stroke-width="1.5"/>
            <rect x="28" y="-9" width="6" height="18" rx="1.5" fill="url(#mj-face)" stroke="#1c2833" stroke-width="1.5"/>
            <path d="M-20 -6 L20 -6 M-20 6 L20 6" stroke="#1c2833" stroke-width="1" opacity=".5"/>
            <g stroke="${glow}" stroke-width="2" fill="none" stroke-linecap="round" filter="url(#sk-glow)">
                <path d="M-14 -4 L-14 4 M-14 -4 L-10 0 M2 -4 L2 4 M-2 -4 L2 -1 L6 -4 M14 -4 L14 4 M10 -1 L14 -4 L18 -1"/>
            </g>
        </g>`;
    return { defs, body };
}

function thorArt() {
    return `
        <g class="th-cape-wrap"><path class="th-cape" d="M-12 -58 C-28 -40 -34 -14 -26 2 L-6 -4 L-2 -56 Z" fill="#b03a2e" stroke="#4a120c" stroke-width="2"/></g>
        <path d="M-8 -24 L-11 -2 L-2 -2 L0 -24 Z M2 -24 L5 -2 L14 -2 L9 -24 Z" fill="#3e2723" stroke="#1b0f0b" stroke-width="1.5"/>
        <path d="M-13 -3 L-1 -3 L0 1 L-14 1 Z M4 -3 L16 -3 L17 1 L3 1 Z" fill="#1b0f0b"/>
        <circle cx="-14" cy="-38" r="15" fill="#1f4e79" stroke="#bdc3c7" stroke-width="3"/>
        <path d="M-14 -53 L-14 -23 M-29 -38 L1 -38" stroke="#e5e8e8" stroke-width="2.5"/>
        <circle cx="-14" cy="-38" r="4" fill="#d4ac0d" stroke="#7d6608" stroke-width="1"/>
        <path d="M-11 -56 L11 -56 L13 -22 L-13 -22 Z" fill="#34495e" stroke="#17202a" stroke-width="2"/>
        <path d="M-10 -50 L10 -50 M-11 -44 L11 -44 M-12 -38 L12 -38" stroke="#5d6d7e" stroke-width="1.2"/>
        <rect x="-13" y="-31" width="26" height="5" fill="#6e2c00"/><rect x="-2" y="-31" width="5" height="5" fill="#d4ac0d"/>
        <circle cx="2" cy="-66" r="9" fill="#f0c8a0" stroke="#784212" stroke-width="1.2"/>
        <path d="M-6 -64 C-7 -52 2 -44 12 -50 C13 -56 11 -61 10 -63 Z" fill="#e67e22" stroke="#873600" stroke-width="1.2"/>
        <path d="M5 -52 L6 -44 L4 -40" fill="none" stroke="#873600" stroke-width="2"/>
        <circle cx="6" cy="-67" r="1.5" fill="#1b2631"/>
        <path d="M-10 -68 C-10 -81 12 -81 12 -68 Z" fill="#aab7b8" stroke="#4d5656" stroke-width="1.5"/>
        <rect x="4" y="-69" width="2.5" height="7" fill="#7f8c8d"/>
        <path d="M-8 -74 C-22 -88 -26 -74 -16 -68 Z M-6 -76 C-14 -92 -20 -84 -14 -74 Z" fill="#f4f6f7" stroke="#95a5a6" stroke-width="1"/>
        <g class="th-arm" style="transform-origin: 6px -53px">
            <path d="M3 -56 L9 -56 L19 -40 L14 -37 Z" fill="#f0c8a0" stroke="#784212" stroke-width="1.2"/>
            <rect x="2" y="-57" width="8" height="5" fill="#34495e"/>
            <circle cx="17" cy="-38" r="3.6" fill="#f0c8a0" stroke="#784212" stroke-width="1.2"/>
        </g>`;
}

function asgard() {
    const tower = (x, w, h) => `
        <rect x="${x}" y="${176 - h}" width="${w}" height="${h}" fill="url(#bb-gold)" stroke="#6e4b0a" stroke-width="2"/>
        <path d="M${x - 4} ${176 - h} L${x + w / 2} ${176 - h - w} L${x + w + 4} ${176 - h} Z" fill="#c9a227" stroke="#6e4b0a" stroke-width="2"/>
        <rect x="${x + w / 2 - 3}" y="${176 - h + 14}" width="6" height="10" rx="3" fill="#fff7c2" filter="url(#sk-glow)"/>
        <rect x="${x + w / 2 - 3}" y="${176 - h + 34}" width="6" height="10" rx="3" fill="#fff7c2" filter="url(#sk-glow)" opacity=".8"/>`;
    return `<g class="bb-asgard">
        <ellipse cx="730" cy="120" rx="110" ry="70" fill="#ffd54f" opacity=".18" filter="url(#sk-blur)"/>
        ${tower(676, 22, 84)}${tower(744, 26, 128)}${tower(784, 22, 92)}${tower(712, 28, 104)}
        <rect x="668" y="138" width="146" height="38" fill="url(#bb-gold)" stroke="#6e4b0a" stroke-width="2"/>
        <path d="M668 138 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8" fill="url(#bb-gold)" stroke="#6e4b0a" stroke-width="1.5"/>
        <path class="bb-gate" d="M728 176 L728 154 C728 142 748 142 748 154 L748 176 Z" fill="#3b2a07" stroke="#6e4b0a" stroke-width="2"/>
    </g>`;
}

function world() {
    const segRainbow = i => RAINBOW.map((c, k) =>
        `<path d="${BRIDGE}" transform="translate(0 ${(k - 2.5) * 4.2})" fill="none" stroke="${c}" stroke-width="4.6" pathLength="${ROUNDS}" stroke-dasharray="1 ${ROUNDS - 1}" stroke-dashoffset="${-i}"/>`).join('');
    const runes = RUNES.slice(0, ROUNDS).map((r, i) => {
        const [x, y] = at((i + 0.5) / ROUNDS);
        return `<g transform="translate(${x.toFixed(1)} ${(y + 42).toFixed(1)})">
            <circle r="17" fill="#18212f" stroke="#4a5b70" stroke-width="2.5"/>
            <path class="bb-rune" d="${r}" fill="none" stroke="#4a5b70" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </g>`;
    }).join('');
    const defs = `
        <linearGradient id="bb-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-400" x2="0" y2="230">
            <stop offset="0" stop-color="#010208"/><stop offset=".6" stop-color="#0a1330"/><stop offset="1" stop-color="#22407a"/></linearGradient>
        <linearGradient id="bb-abyss" gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="420">
            <stop offset="0" stop-color="#1a2f5a"/><stop offset="1" stop-color="#010207"/></linearGradient>
        <linearGradient id="bb-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3a4f"/><stop offset="1" stop-color="#080b12"/></linearGradient>
        <linearGradient id="bb-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe082"/><stop offset=".5" stop-color="#e0a92a"/><stop offset="1" stop-color="#8a5a0b"/></linearGradient>
        <linearGradient id="bb-beam" x1="0" y1="0" x2="1" y2="0">${RAINBOW.map((c, k) => `<stop offset="${(k / (RAINBOW.length - 1)).toFixed(2)}" stop-color="${c}"/>`).join('')}</linearGradient>
        <linearGradient id="bb-aurora" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#69f0ae" stop-opacity="0"/><stop offset=".5" stop-color="#69f0ae" stop-opacity=".7"/><stop offset=".8" stop-color="#b388ff" stop-opacity=".5"/><stop offset="1" stop-color="#b388ff" stop-opacity="0"/></linearGradient>
        ${hammerArt().defs}`;
    const stars = Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 149) % 1500 - 350}" cy="${-380 + ((i * 83) % 420)}" r="${i % 4 ? 0.9 : 1.6}" fill="#fff" opacity="${0.35 + (i % 3) * 0.2}"/>`).join('');
    const cloud = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}" filter="url(#sk-blur)"><ellipse rx="90" ry="26" fill="#1c2742"/><ellipse cx="-50" cy="-12" rx="50" ry="22" fill="#24345a"/><ellipse cx="40" cy="-16" rx="60" ry="26" fill="#1f2d4f"/></g>`;
    const backdrop = `
        <rect x="-1200" y="-1200" width="3200" height="1500" fill="url(#bb-sky)"/>
        ${stars}
        <g class="bb-aurora" opacity="0">
            <path d="M-200 -40 C0 -120 150 0 320 -80 C480 -150 640 -40 1000 -110 L1000 -10 C640 60 480 -50 320 20 C150 90 0 -20 -200 60 Z" fill="url(#bb-aurora)" filter="url(#sk-blur)"/>
            <path d="M-200 -160 C40 -220 220 -120 400 -190 C560 -250 760 -150 1000 -210 L1000 -140 C760 -80 560 -180 400 -120 C220 -50 40 -150 -200 -90 Z" fill="url(#bb-aurora)" filter="url(#sk-blur)" opacity=".7"/>
        </g>
        ${cloud(120, -10, 1.4, 0.9)}${cloud(520, -40, 1.8, 0.85)}${cloud(860, 10, 1.3, 0.8)}${cloud(-200, 30, 1.5, 0.8)}
        <path d="M-1200 230 L-1200 150 L-600 120 L-380 80 L-260 120 L-120 70 L20 130 L160 96 L300 140 L420 100 L560 136 L700 90 L860 128 L1000 84 L1300 130 L2000 110 L2000 230 Z" fill="#141f38"/>
        <path d="M-380 80 L-350 92 L-330 86 L-300 100 M-120 70 L-96 84 L-80 80 M160 96 L176 104 L190 102 M420 100 L440 110 M700 90 L720 102 L736 98 M1000 84 L1020 96" fill="none" stroke="#dfe9f5" stroke-width="3" opacity=".7"/>
        <rect x="-1200" y="200" width="3200" height="1200" fill="url(#bb-abyss)"/>
        <g filter="url(#sk-blur)" opacity=".5"><ellipse cx="400" cy="270" rx="260" ry="30" fill="#4fc3f7" opacity=".35"/><ellipse cx="300" cy="300" rx="200" ry="24" fill="#9ad8ff" opacity=".2"/></g>
        <path d="M-1200 205 L150 205 L162 214 L150 240 L168 280 L150 330 L160 700 L-1200 700 Z" fill="url(#bb-rock)" stroke="#40546e" stroke-width="2"/>
        <path d="M2000 176 L650 176 L638 188 L652 214 L636 260 L654 320 L640 700 L2000 700 Z" fill="url(#bb-rock)" stroke="#40546e" stroke-width="2"/>
        ${asgard()}
        <rect class="bb-beam" x="620" y="-900" width="60" height="1075" fill="url(#bb-beam)" opacity="0" filter="url(#sk-glow-big)" style="transform-box: fill-box; transform-origin: 50% 100%"/>
        <path d="${BRIDGE}" fill="none" stroke="#9ad8ff" stroke-opacity=".12" stroke-width="28"/>
        <path d="${BRIDGE}" fill="none" stroke="#9ad8ff" stroke-opacity=".45" stroke-width="2" stroke-dasharray="6 8"/>
        ${Array.from({ length: ROUNDS }, (_, i) => `<g class="bb-seg" opacity="0" filter="url(#sk-glow)">${segRainbow(i)}</g>`).join('')}
        ${runes}`;
    const [sx, sy] = [112, 205];
    const actors = `
        <g transform="translate(${sx} ${sy})"><g class="bb-thor"><g class="bb-bob">${thorArt()}</g></g></g>
        <g class="bb-mj-pos" transform="translate(0 0)"><g class="bb-mj" opacity="0">${hammerArt().body}</g></g>`;
    return { defs, backdrop, actors, start: [sx, sy] };
}

const STYLE = `
    .bb-bob.walk { animation: bb-bob .28s ease-in-out infinite alternate; }
    @keyframes bb-bob { from { transform: translateY(0); } to { transform: translateY(-4px); } }
    .th-cape-wrap { animation: bb-cape 1.6s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: 80% 0%; }
    @keyframes bb-cape { from { transform: skewX(0deg); } to { transform: skewX(8deg); } }
    .bb-rune.lit { stroke: #e1f7ff; filter: url(#sk-glow-big); }
    .bb-aurora.on { animation: bb-sway 5s ease-in-out infinite alternate; }
    @keyframes bb-sway { from { transform: translateX(-40px); } to { transform: translateX(40px); } }
    .bb-mj.spin { animation: bb-spin .3s linear infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes bb-spin { to { transform: rotate(360deg); } }
`;

// A raven, wings up, facing right, about 40 wide.
const RAVEN = 'M0 0 C-8 -4 -14 -14 -24 -16 C-16 -8 -12 -2 -10 2 L-20 6 L-8 6 C-4 10 4 10 10 6 L18 4 L12 0 C14 -10 22 -18 26 -22 C14 -20 6 -10 0 0 Z';

export function initBifrostBridge(container, words, onBack) {
    return createReadWriteGame(container, words, onBack, {
        key: 'norse', theme: 'norse', title: 'Bifrost Bridge', sounds: SOUNDS, defaults: DEFAULTS, finalePrompt: 'The bridge is lit!',
        again: () => initBifrostBridge(container, words, onBack),
        scene(el, shell) {
            const art = world();
            const stage = createStage(el, shell, art);
            const style = document.createElement('style');
            style.textContent = STYLE;
            el.appendChild(style);
            stage.embers(30, { area: { x: -200, y: -260, w: 1200 }, colors: ['#ffffff', '#cfe9ff'], rise: -480, size: [0.8, 2] });
            const thor = stage.$('.bb-thor');
            const bob = stage.$('.bb-bob');
            const arm = stage.$('.th-arm');
            const segs = [...stage.svg.querySelectorAll('.bb-seg')];
            const runes = [...stage.svg.querySelectorAll('.bb-rune')];
            const mjPos = stage.$('.bb-mj-pos');
            const mj = stage.$('.bb-mj');
            let pos = [0, 0];
            const walkTo = async ([x, y], ms = 900) => {
                const to = [x - art.start[0], y - art.start[1]];
                bob.classList.add('walk');
                await animate(thor, [{ transform: `translate(${pos[0]}px, ${pos[1]}px)` }, { transform: `translate(${to[0]}px, ${to[1]}px)` }], { duration: ms, easing: 'ease-in-out' });
                bob.classList.remove('walk');
                pos = to;
            };
            // Where Thor stands after `step` words: on the bridge, and at the end in front of Asgard.
            const standAt = step => { const [x, y] = at(Math.min(0.97, step / ROUNDS)); return [x, y - 12]; };
            const strike = async (x, y, big = false) => {
                sfx.thunder();
                stage.flash('#d6f3ff', 450, big ? 0.7 : 0.45);
                stage.shake(big ? 14 : 8, 450);
                await stage.bolt(x + (Math.random() * 80 - 40), -320, x, y, { width: big ? 7 : 5 });
            };
            return {
                // One word: lightning strikes the next rune, that stretch of the bridge lights, Thor strides on.
                async advance(step) {
                    const i = step - 1;
                    const [rx, ry] = at((i + 0.5) / ROUNDS);
                    strike(rx, ry + 42);
                    await shell.wait(120);
                    runes[i]?.classList.add('lit');
                    stage.ring(rx, ry + 42, { color: '#b3ecff', r: 70, squash: 1, width: 3, ms: 600 });
                    stage.burstAtPoint(rx, ry, { colors: [...RAINBOW, '#fff'], count: 18, spread: 110, size: 6 });
                    sfx.spark();
                    animate(segs[i], [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
                    await walkTo(standAt(step));
                },
                async finale(announce) {
                    const end = pick(ENDINGS);
                    const focus = { x: 500, y: -40, w: 320, h: 250 };
                    await stage.camera(focus, 900);
                    // The storm gathers... then Mjölnir crashes down into Thor's raised hand.
                    shell.prompt.textContent = 'Thor calls his hammer!';
                    say('Thor calls his hammer!');
                    const [tx, ty] = standAt(ROUNDS);
                    const hand = [tx + 14, ty - 70];       // the hand, arm raised up and forward
                    const grip = [hand[0], hand[1] - 36];  // the hammer head sits above the hand
                    mjPos.setAttribute('transform', `translate(${grip[0].toFixed(1)} ${grip[1].toFixed(1)})`);
                    sfx.charge();
                    animate(arm, [{ transform: 'rotate(0)' }, { transform: 'rotate(-120deg)' }], { duration: 700, easing: 'ease-out' });
                    mj.classList.add('spin');
                    mj.setAttribute('opacity', '1');
                    await animate(mj, [{ transform: 'translate(120px, -420px) scale(1.4)' }, { transform: 'translate(0, 0) scale(1)' }], { duration: 1100, easing: 'cubic-bezier(.5,0,.9,.6)' });
                    mj.classList.remove('spin');
                    animate(mj, [{ transform: 'rotate(0)' }], { duration: 1 });
                    strike(grip[0], grip[1], true);
                    stage.ring(tx, ty, { color: '#b3ecff', r: 160, width: 4 });
                    stage.burstAtPoint(grip[0], grip[1], { colors: ['#e1f7ff', '#7fdbff', '#fff'], count: 30, spread: 160, size: 6 });
                    await shell.wait(1100);
                    announce(end.text);
                    if (end.id === 'thunder') {
                        stage.camera({ x: 420, y: -200, w: 420, h: 420 }, 600);
                        for (let i = 0; i < 3; i++) {
                            await shell.wait(250);
                            strike(grip[0], grip[1], true);
                            stage.bolt(grip[0], grip[1], grip[0] - 160 + i * 140, 176 + 30, { width: 4 });
                            await shell.wait(450);
                        }
                    } else if (end.id === 'ravens') {
                        stage.camera({ x: 470, y: -80, w: 380, h: 290 }, 600);
                        sfx.whoosh();
                        const fly = (dx, delay) => {
                            const outer = svgEl('g', { transform: 'translate(760 -40)' }, stage.fx);
                            const r = svgEl('g', { class: 'bb-raven' }, outer);
                            svgEl('path', { d: RAVEN, fill: '#0b0d14', stroke: '#4a5b70', 'stroke-width': 1 }, r);
                            svgEl('circle', { cx: 13, cy: 1, r: 1.4, fill: '#ffd23f' }, r);
                            return animate(r, [
                                { transform: 'translate(-420px, -60px) scale(.8)' },
                                { transform: `translate(${-200 + dx}px, 60px) scale(1)`, offset: 0.35 },
                                { transform: `translate(${60 + dx}px, -40px) scale(1.2)`, offset: 0.65 },
                                { transform: `translate(${-16 + dx}px, ${40 + dx / 3}px) scale(1)` }
                            ], { duration: 2600, delay, easing: 'ease-in-out' });
                        };
                        await Promise.all([fly(0, 0), fly(-40, 300)]);
                        sfx.coin();
                    } else if (end.id === 'beam') {
                        const beam = stage.$('.bb-beam');
                        stage.camera({ x: 380, y: -320, w: 460, h: 520 }, 700);
                        sfx.charge();
                        await shell.wait(500);
                        sfx.thunder();
                        stage.flash('#fff', 600, 0.6);
                        stage.shake(12, 700);
                        await animate(beam, [{ opacity: 0, transform: 'scaleY(0)' }, { opacity: 0.95, transform: 'scaleY(1)' }], { duration: 700, easing: 'ease-out' });
                        segs.forEach(s => animate(s, [{ opacity: 1 }, { opacity: 0.5 }, { opacity: 1 }], { duration: 700, iterations: 2, fill: 'none' }));
                        await shell.wait(1200);
                        animate(beam, [{ opacity: 0.95 }, { opacity: 0.35 }], { duration: 800 });
                    } else {
                        const aurora = stage.$('.bb-aurora');
                        stage.camera({ x: 300, y: -260, w: 520, h: 460 }, 900);
                        sfx.powerUp();
                        aurora.classList.add('on');
                        await animate(aurora, [{ opacity: 0 }, { opacity: 1 }], { duration: 1600 });
                        stage.burstAtPoint(560, -150, { colors: ['#69f0ae', '#b388ff', '#fff'], count: 24, spread: 220, size: 5 });
                        await shell.wait(1000);
                    }
                    await stage.camera(focus, 700);
                    const t = hammerArt();
                    return {
                        emoji: trophy({ viewBox: '-46 -30 92 96', defs: t.defs, body: `<circle r="40" cy="10" fill="none" stroke="#4fc3f7" stroke-width="2" stroke-dasharray="4 5" opacity=".7"/>${t.body}` }, 'Mjölnir', "Thor's hammer"),
                        title: end.text
                    };
                }
            };
        }
    });
}
