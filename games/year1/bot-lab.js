// Game 9: "Bot Lab" — read and write soft c, y (baby) and al words to build a robot, one part per word.
// The read / write loop is the shared engine in read-write.js.
//
// Look: a dark robotics lab with a blueprint grid, an assembly pad and two screens (a build list and
// a power meter). Animation style: MECH — hard, precise, mechanical. Each word slams a part down
// onto the robot with welding sparks and a clank; the finale boots the robot up (core spins up,
// visor lights) and plays one of four endings. Every robot gets a paint job and a code name
// (variable reward), shown on the trophy card.
import { createReadWriteGame, ROUNDS } from './read-write.js';
import { createStage, svgEl, trophy } from './scene-kit.js';
import { sfx, pick, animate, say } from '../../phonics/engine.js';

const SOUNDS = ['c', 'y-baby', 'al'];
export const DEFAULTS = ['w-city', 'w-rice', 'w-pencil', 'w-face', 'w-mice', 'w-baby', 'w-puppy', 'w-bunny', 'w-teddy',
    'w-pony', 'w-walk', 'w-talk', 'w-chalk', 'w-wall'];
export const PAINTS = [
    { name: 'Crimson', main: '#c0392b', dark: '#6e1d15', light: '#ec7063', glow: '#00e5ff' },
    { name: 'Cobalt', main: '#1f5fbf', dark: '#0d2b5c', light: '#5dade2', glow: '#ffd23f' },
    { name: 'Emerald', main: '#16a085', dark: '#0b4f42', light: '#48c9b0', glow: '#ff4081' },
    { name: 'Violet', main: '#7d3cc8', dark: '#3b1a63', light: '#bb8fce', glow: '#69f0ae' },
    { name: 'Gold', main: '#d4a017', dark: '#6e5207', light: '#f7dc6f', glow: '#00e5ff' },
    { name: 'Graphite', main: '#4d5a66', dark: '#1c232a', light: '#85929e', glow: '#ff5252' }
];
const NAMES = [['Volt', 'Volt'], ['Titan', 'Titan'], ['Blaze', 'Blaze'], ['Atlas', 'Atlas'], ['Nova', 'Nova'], ['Bolt', 'Bolt'], ['Zeta', 'Zeta'], ['Rex', 'Rex']];
const ENDINGS = [
    { id: 'rocket', text: n => `${n} fires rocket boots! Whoosh!` },
    { id: 'lasers', text: n => `${n} zaps the drones with laser eyes!` },
    { id: 'punch', text: n => `${n} does a power punch! BOOM!` },
    { id: 'sword', text: n => `${n} draws an energy sword!` }
];
// Parts in build order: legs, body, arms, head (also the build list on the screen).
const PARTS = ['legs', 'body', 'arms', 'head'];
const PAD = [400, 262];

// ---------- Art ----------

// The robot, feet on y = 0, about 190 tall, facing the viewer. Each part is a group.
export function botArt(p) {
    const s = `stroke="#0b0f14" stroke-width="2.2" stroke-linejoin="round"`;
    const steel = '#3d4852', steelLight = '#7f8c99';
    const defs = `
        <linearGradient id="bt-${p.name}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p.light}"/><stop offset=".45" stop-color="${p.main}"/><stop offset="1" stop-color="${p.dark}"/></linearGradient>
        <linearGradient id="bt-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2c353d"/><stop offset=".5" stop-color="${steelLight}"/><stop offset="1" stop-color="#2c353d"/></linearGradient>
        <radialGradient id="bt-core-${p.name}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="${p.glow}"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></radialGradient>
        <linearGradient id="bt-jet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#ffd23f"/><stop offset=".7" stop-color="#ff7a1a"/><stop offset="1" stop-color="#ff3b1a" stop-opacity="0"/></linearGradient>`;
    const paint = `url(#bt-${p.name})`;
    const leg = x => `
        <rect x="${x - 8}" y="-80" width="16" height="32" rx="3" fill="url(#bt-steel)" ${s}/>
        <circle cx="${x}" cy="-46" r="8" fill="${steel}" ${s}/>
        <path d="M${x - 12} -44 L${x + 12} -44 L${x + 10} -12 L${x - 10} -12 Z" fill="${paint}" ${s}/>
        <path d="M${x - 7} -38 L${x + 7} -38" stroke="${p.dark}" stroke-width="2"/>
        <path d="M${x - 16} -12 L${x + 16} -12 L${x + 18} 0 L${x - 18} 0 Z" fill="${steel}" ${s}/>`;
    const arm = side => {
        const x = side * 46;
        return `
        <rect x="${x - 7}" y="-128" width="14" height="30" rx="3" fill="url(#bt-steel)" ${s}/>
        <path d="M${x - 11} -100 L${x + 11} -100 L${x + 13} -66 L${x - 13} -66 Z" fill="${paint}" ${s}/>
        <path d="M${x - 9} -90 L${x + 9} -90 M${x - 9} -82 L${x + 9} -82" stroke="${p.dark}" stroke-width="2"/>
        <rect x="${x - 12}" y="-66" width="24" height="18" rx="5" fill="${steel}" ${s}/>
        <path d="M${x - 12} -60 L${x + 12} -60 M${x - 12} -54 L${x + 12} -54" stroke="#0b0f14" stroke-width="1.5"/>
        <path d="M${x - 20} -144 C${x - 20} -152 ${x + 20} -152 ${x + 20} -144 L${x + 16} -124 L${x - 16} -124 Z" fill="${paint}" ${s}/>`;
    };
    const body = `
        <g class="bt-part bt-legs">
            <g class="bt-jets" opacity="0">
                <path class="bt-flame" d="M-30 0 L-10 0 L-20 46 Z M10 0 L30 0 L20 46 Z" fill="url(#bt-jet)" filter="url(#sk-glow)"/>
            </g>
            ${leg(-20)}${leg(20)}
        </g>
        <g class="bt-part bt-body">
            <rect x="-26" y="-92" width="52" height="16" rx="4" fill="${steel}" ${s}/>
            <path d="M-38 -146 L38 -146 L30 -92 L-30 -92 Z" fill="${paint}" ${s}/>
            <path d="M-38 -146 L38 -146 L36 -134 L-36 -134 Z" fill="${p.light}" opacity=".35"/>
            <path d="M-26 -104 L-12 -104 M12 -104 L26 -104 M-24 -98 L-12 -98 M12 -98 L24 -98" stroke="${p.dark}" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="0" cy="-118" r="15" fill="#0b0f14" stroke="${steelLight}" stroke-width="3"/>
            <circle class="bt-core" cx="0" cy="-118" r="11" fill="url(#bt-core-${p.name})" opacity=".35"/>
            <path class="bt-core-spin" d="M0 -128 L0 -108 M-10 -118 L10 -118" stroke="${p.glow}" stroke-width="2" opacity=".5" style="transform-box: fill-box; transform-origin: center"/>
        </g>
        <g class="bt-part bt-arms">
            <g class="bt-arm-l">${arm(-1)}</g>
            <g class="bt-arm-r" style="transform-origin: 46px -136px">
                ${arm(1)}
                <rect class="bt-sword" x="42" y="-128" width="8" height="72" rx="4" fill="${p.glow}" filter="url(#sk-glow-big)" style="transform-box: fill-box; transform-origin: 50% 100%; transform: scaleY(0)"/>
            </g>
        </g>
        <g class="bt-part bt-head">
            <rect x="-10" y="-156" width="20" height="12" fill="url(#bt-steel)" ${s}/>
            <path d="M-26 -160 L-24 -190 C-20 -200 20 -200 24 -190 L26 -160 Z" fill="${paint}" ${s}/>
            <rect x="-20" y="-182" width="40" height="11" rx="5" fill="#0b0f14"/>
            <rect class="bt-visor" x="-18" y="-180" width="36" height="7" rx="3.5" fill="${p.glow}" filter="url(#sk-glow)" opacity=".15"/>
            <path d="M14 -198 L22 -214" stroke="${steelLight}" stroke-width="3" stroke-linecap="round"/>
            <circle class="bt-tip" cx="22" cy="-216" r="3.5" fill="${p.glow}" filter="url(#sk-glow)"/>
            <path d="M-28 -176 L-32 -176 L-32 -166 L-28 -166 M28 -176 L32 -176 L32 -166 L28 -166" fill="${steel}" ${s}/>
        </g>`;
    return { defs, body, viewBox: '-70 -226 140 280' };
}

function lab(p) {
    const defs = `
        <linearGradient id="bl-wall" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="262"><stop offset="0" stop-color="#03070d"/><stop offset="1" stop-color="#0d2233"/></linearGradient>
        <linearGradient id="bl-floor" gradientUnits="userSpaceOnUse" x1="0" y1="262" x2="0" y2="460"><stop offset="0" stop-color="#1b2a38"/><stop offset="1" stop-color="#05090d"/></linearGradient>
        <pattern id="bl-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0 L0 0 L0 24" fill="none" stroke="#00e5ff" stroke-opacity=".09" stroke-width="1"/></pattern>
        <pattern id="bl-hazard" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="14" fill="#f1c40f"/><rect x="7" width="7" height="14" fill="#17202a"/></pattern>
        <radialGradient id="bl-padglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${p.glow}" stop-opacity=".55"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></radialGradient>
        ${botArt(p).defs}`;
    const screen = (x, y, w, h, inner) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="6" fill="#06121c" stroke="#00e5ff" stroke-opacity=".5" stroke-width="2"/>${inner}</g>`;
    const list = PARTS.map((part, i) => `
        <g transform="translate(12 ${24 + i * 22})">
            <rect class="bl-box" width="12" height="12" rx="2" fill="none" stroke="#5d7a8c" stroke-width="2"/>
            <path class="bl-tick" d="M2 6 L5 10 L11 2" fill="none" stroke="#69f0ae" stroke-width="2.5" opacity="0"/>
            <text class="bl-label" x="20" y="11" font-size="13" font-weight="800" fill="#5d7a8c" font-family="Outfit, sans-serif" letter-spacing="1">${part.toUpperCase()}</text>
        </g>`).join('');
    const backdrop = `
        <rect x="-1200" y="-1200" width="3200" height="1462" fill="url(#bl-wall)"/>
        <rect x="-1200" y="-1200" width="3200" height="1462" fill="url(#bl-grid)"/>
        <path d="M-1200 20 L2000 20 M-1200 28 L2000 28" stroke="#2c3e50" stroke-width="3"/>
        <g class="bl-crane"><rect x="370" y="14" width="60" height="16" rx="3" fill="#2c3e50" stroke="#00e5ff" stroke-opacity=".4"/><path d="M400 30 L400 54" stroke="#5d6d7e" stroke-width="3"/><path d="M390 54 L410 54 L404 62 L396 62 Z" fill="#5d6d7e"/></g>
        <g opacity=".85">
            <rect x="230" y="40" width="14" height="222" fill="#22313f" stroke="#0b0f14" stroke-width="2"/><rect x="230" y="200" width="14" height="40" fill="url(#bl-hazard)"/>
            <rect x="556" y="40" width="14" height="222" fill="#22313f" stroke="#0b0f14" stroke-width="2"/><rect x="556" y="200" width="14" height="40" fill="url(#bl-hazard)"/>
            <rect x="244" y="120" width="30" height="8" fill="#34495e"/><rect x="526" y="120" width="30" height="8" fill="#34495e"/>
        </g>
        ${screen(40, 60, 120, 118, `<text x="12" y="16" font-size="11" font-weight="800" fill="#00e5ff" font-family="Outfit, sans-serif" letter-spacing="2" opacity=".8">BUILD</text>${list}`)}
        ${screen(640, 60, 120, 118, `
            <text x="12" y="16" font-size="11" font-weight="800" fill="#00e5ff" font-family="Outfit, sans-serif" letter-spacing="2" opacity=".8">POWER</text>
            <rect x="14" y="26" width="92" height="20" rx="4" fill="none" stroke="#5d7a8c" stroke-width="2"/>
            <rect class="bl-power" x="17" y="29" width="0" height="14" rx="2" fill="${p.glow}" filter="url(#sk-glow)"/>
            <text class="bl-pct" x="60" y="72" text-anchor="middle" font-size="22" font-weight="900" fill="${p.glow}" font-family="Outfit, sans-serif">0%</text>
            <path class="bl-wave" d="M12 96 L30 96 L36 84 L44 106 L52 90 L58 96 L108 96" fill="none" stroke="#69f0ae" stroke-width="2" opacity=".6"/>`)}
        <rect x="-1200" y="262" width="3200" height="1000" fill="url(#bl-floor)"/>
        <path d="M-1200 262 L2000 262" stroke="#00e5ff" stroke-opacity=".35" stroke-width="2"/>
        <ellipse cx="${PAD[0]}" cy="${PAD[1] + 4}" rx="110" ry="18" fill="url(#bl-padglow)"/>
        <ellipse cx="${PAD[0]}" cy="${PAD[1] + 4}" rx="80" ry="11" fill="#17202a" stroke="${p.glow}" stroke-width="2.5" filter="url(#sk-glow)"/>
        <ellipse cx="${PAD[0]}" cy="${PAD[1] + 4}" rx="58" ry="7" fill="none" stroke="${p.glow}" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="6 5"/>`;
    const actors = `<g transform="translate(${PAD[0]} ${PAD[1]})"><g class="bt-bot">${botArt(p).body}</g></g>`;
    return { defs, backdrop, actors };
}

const STYLE = `
    .sk-svg .bt-part { opacity: 0; }
    .sk-svg .bt-part.on { opacity: 1; }
    .bt-core-spin.on { animation: bt-spin .6s linear infinite; opacity: 1 !important; }
    @keyframes bt-spin { to { transform: rotate(360deg); } }
    .bt-tip { animation: bt-blink 1.2s steps(2) infinite; }
    @keyframes bt-blink { 50% { opacity: .2; } }
    .bt-flame.on { animation: bt-flicker .1s steps(2) infinite; }
    @keyframes bt-flicker { 50% { opacity: .75; } }
    .bl-wave { animation: bl-scan 1.6s linear infinite; }
    @keyframes bl-scan { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -40; } }
`;

export function initBotLab(container, words, onBack) {
    return createReadWriteGame(container, words, onBack, {
        key: 'lab', theme: 'lab', title: 'Bot Lab', sounds: SOUNDS, defaults: DEFAULTS, finalePrompt: 'Robot complete!',
        again: () => initBotLab(container, words, onBack),
        scene(el, shell) {
            const paint = pick(PAINTS);
            const [name, spoken] = pick(NAMES);
            const code = `${name}-${2 + Math.floor(Math.random() * 8)}`;
            const codeSpoken = code.replace('-', ' ');
            const stage = createStage(el, shell, lab(paint));
            const style = document.createElement('style');
            style.textContent = STYLE;
            el.appendChild(style);
            stage.embers(12, { area: { x: 0, y: 270, w: 800 }, colors: ['#00e5ff', '#84ffff'], rise: 140, size: [0.8, 1.6] });
            const bot = stage.$('.bt-bot');
            const power = stage.$('.bl-power');
            const pct = stage.$('.bl-pct');
            const setPower = n => {
                animate(power, [{ width: `${power.getAttribute('width')}px` }, { width: `${(86 * n) / 100}px` }], { duration: 500 });
                power.setAttribute('width', (86 * n) / 100);
                pct.textContent = `${Math.round(n)}%`;
            };
            const core = stage.$('.bt-core');
            const visor = stage.$('.bt-visor');
            const weld = (x, y) => {
                sfx.spark();
                stage.burstAtPoint(x, y, { colors: ['#fff', '#ffd23f', '#84ffff'], count: 16, spread: 70, size: 3 });
            };
            // Where each part's joints are (for the welding sparks), in design units.
            const JOINTS = { legs: [[380, 182], [420, 182]], body: [[400, 170], [400, 120]], arms: [[354, 128], [446, 128]], head: [[400, 108]] };
            return {
                // One word: a part drops onto the robot, clanks, is welded on; its line on the screen ticks.
                async advance(step) {
                    const part = PARTS[Math.min(step, ROUNDS) - 1];
                    const g = stage.$(`.bt-${part}`);
                    g.classList.add('on');
                    sfx.whoosh();
                    await animate(g, [{ transform: 'translateY(-320px)' }, { transform: 'translateY(0)', offset: 0.7 }, { transform: 'translateY(-10px)', offset: 0.85 }, { transform: 'translateY(0)' }], { duration: 650, easing: 'ease-in' });
                    sfx.clank();
                    stage.shake(7, 350);
                    stage.flash('#84ffff', 340, 0.18);
                    for (const [x, y] of JOINTS[part]) weld(x, y);
                    const row = stage.svg.querySelectorAll('.bl-tick')[step - 1];
                    row?.setAttribute('opacity', '1');
                    stage.svg.querySelectorAll('.bl-label')[step - 1]?.setAttribute('fill', '#e8f8f5');
                    setPower((step / ROUNDS) * 80);
                    await shell.wait(300);
                    weld(...JOINTS[part][0]);
                },
                async finale(announce) {
                    const end = pick(ENDINGS);
                    const focus = { x: 290, y: 30, w: 220, h: 250 };
                    await stage.camera(focus, 900);
                    // Boot: the core spins up, the power meter fills, the visor flickers on.
                    shell.prompt.textContent = 'Powering up...';
                    say('Powering up!');
                    sfx.charge();
                    stage.$('.bt-core-spin').classList.add('on');
                    setPower(100);
                    await animate(core, [{ transform: 'scale(1)', opacity: 0.35 }, { transform: 'scale(1.8)', opacity: 1 }, { transform: 'scale(1.2)', opacity: 1 }], { duration: 1000, easing: 'ease-in' });
                    core.style.opacity = '1';
                    for (let i = 0; i < 3; i++) {
                        visor.setAttribute('opacity', '1'); sfx.tick(); await shell.wait(110);
                        visor.setAttribute('opacity', '.15'); await shell.wait(110);
                    }
                    visor.setAttribute('opacity', '1');
                    sfx.powerUp();
                    stage.flash(paint.glow, 500, 0.3);
                    stage.ring(PAD[0], PAD[1] + 4, { color: paint.glow, r: 160, width: 4 });
                    shell.prompt.textContent = `${code} is online!`;
                    say(`${codeSpoken} is online!`);
                    await shell.wait(1500);
                    announce(end.text(code));
                    say(end.text(codeSpoken));
                    if (end.id === 'rocket') {
                        const jets = stage.$('.bt-jets');
                        const flame = stage.$('.bt-flame');
                        stage.camera({ x: 220, y: -260, w: 360, h: 540 }, 700);
                        jets.setAttribute('opacity', '1');
                        flame.classList.add('on');
                        sfx.flame();
                        stage.shake(6, 600);
                        await animate(bot, [{ transform: 'translateY(0)' }, { transform: 'translateY(4px)', offset: 0.2 }, { transform: 'translateY(-260px)' }], { duration: 1400, easing: 'ease-in' });
                        sfx.whoosh();
                        await animate(bot, [{ transform: 'translateY(-260px)' }, { transform: 'translateY(-280px) rotate(4deg)' }, { transform: 'translateY(-260px) rotate(-4deg)' }, { transform: 'translateY(0)' }], { duration: 1600, easing: 'ease-in-out' });
                        flame.classList.remove('on');
                        jets.setAttribute('opacity', '0');
                        sfx.slam();
                        stage.shake(12, 500);
                        stage.ring(PAD[0], PAD[1] + 4, { color: '#ffd23f', r: 200, width: 5 });
                        stage.burstAtPoint(PAD[0], PAD[1], { colors: ['#ffd23f', '#ff7a1a', '#fff'], count: 24, spread: 150, size: 5 });
                    } else if (end.id === 'lasers') {
                        stage.camera({ x: 300, y: -60, w: 500, h: 340 }, 700);
                        const drones = [[530, -30], [640, 0], [590, -80]].map(([x, y]) => {
                            const d = svgEl('g', { transform: `translate(${x} ${y}) scale(1.6)` }, stage.fx);
                            svgEl('ellipse', { rx: 18, ry: 7, fill: '#2c3e50', stroke: '#ff5252', 'stroke-width': 2 }, d);
                            svgEl('circle', { r: 4, fill: '#ff5252', filter: 'url(#sk-glow)' }, d);
                            svgEl('path', { d: 'M-24 -6 L-12 -6 M12 -6 L24 -6', stroke: '#7f8c99', 'stroke-width': 2 }, d);
                            return { d, x, y };
                        });
                        drones.forEach(({ d }, i) => animate(d, [{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }], { duration: 400 + i * 80, iterations: 8, direction: 'alternate', fill: 'none' }));
                        await shell.wait(700);
                        for (const { d, x, y } of drones) {
                            sfx.laser();
                            const beam = svgEl('g', { filter: 'url(#sk-glow-big)' }, stage.fx);
                            for (const ex of [392, 408]) svgEl('line', { x1: ex, y1: PAD[1] - 176, x2: x, y2: y, stroke: paint.glow, 'stroke-width': 4, 'stroke-linecap': 'round' }, beam);
                            await animate(beam, [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }], { duration: 420 });
                            beam.remove();
                            sfx.zap();
                            stage.burstAtPoint(x, y, { colors: ['#ff5252', '#ffd23f', '#fff'], count: 20, spread: 90, size: 5 });
                            stage.ring(x, y, { color: '#ffd23f', r: 50, squash: 1, width: 3, ms: 500 });
                            d.remove();
                            await shell.wait(250);
                        }
                    } else if (end.id === 'punch') {
                        const armR = stage.$('.bt-arm-r');
                        stage.camera({ x: 200, y: 0, w: 400, h: 300 }, 600);
                        sfx.charge();
                        await animate(armR, [{ transform: 'rotate(0)' }, { transform: 'rotate(-160deg)' }], { duration: 600, easing: 'ease-out' });
                        await shell.wait(250);
                        await animate(bot, [{ transform: 'translateY(0)' }, { transform: 'translateY(-30px)' }, { transform: 'translateY(6px)' }, { transform: 'translateY(0)' }], { duration: 500, easing: 'ease-in' });
                        animate(armR, [{ transform: 'rotate(-160deg)' }, { transform: 'rotate(0)' }], { duration: 200 });
                        sfx.thunder();
                        stage.flash('#fff', 500, 0.5);
                        stage.shake(16, 800);
                        stage.ring(PAD[0], PAD[1] + 4, { color: paint.glow, r: 320, width: 6, ms: 900 });
                        stage.ring(PAD[0], PAD[1] + 4, { color: '#fff', r: 200, width: 3, ms: 700 });
                        stage.burstAtPoint(PAD[0] + 40, PAD[1], { colors: ['#fff', paint.glow, '#7f8c99'], count: 30, spread: 200, size: 5 });
                        await shell.wait(900);
                    } else {
                        const armR = stage.$('.bt-arm-r');
                        const sword = stage.$('.bt-sword');
                        stage.camera({ x: 240, y: -40, w: 340, h: 320 }, 600);
                        await animate(armR, [{ transform: 'rotate(0)' }, { transform: 'rotate(-150deg)' }], { duration: 500, easing: 'ease-out' });
                        sfx.charge();
                        await animate(sword, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1.15)' }, { transform: 'scaleY(1)' }], { duration: 500 });
                        stage.flash(paint.glow, 400, 0.3);
                        await shell.wait(400);
                        sfx.laser(); sfx.whoosh();
                        await animate(armR, [{ transform: 'rotate(-150deg)' }, { transform: 'rotate(-20deg)' }], { duration: 280, easing: 'ease-in' });
                        const arc = svgEl('path', { d: 'M520 40 A150 150 0 0 1 470 250', fill: 'none', stroke: paint.glow, 'stroke-width': 8, 'stroke-linecap': 'round', filter: 'url(#sk-glow-big)', pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 }, stage.fx);
                        await animate(arc, [{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1, offset: 0.5 }, { strokeDashoffset: 0, opacity: 0 }], { duration: 650 });
                        arc.remove();
                        stage.shake(8, 400);
                        await shell.wait(500);
                    }
                    await stage.camera(focus, 700);
                    // The trophy shows the robot switched on: visor and core lit.
                    const art = botArt(paint);
                    art.body = art.body.replace('opacity=".15"', 'opacity="1"').replace('opacity=".35"', 'opacity="1"');
                    return { emoji: trophy(art, code, `${paint.name} mech`), title: end.text(code) };
                }
            };
        }
    });
}
