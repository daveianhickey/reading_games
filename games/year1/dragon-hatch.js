// Game 7: "Dragon Hatch" — read and write magic e words (a-e, e-e, i-e, o-e, u-e) to hatch a dragon egg.
// The read / write loop is the shared engine in read-write.js (Goat Boat's loop for many sounds).
//
// Look: a volcanic lair at night. Animation style: FIRE — organic, glowing, smouldering. Embers
// drift up all the time; each word cracks the obsidian egg and the light inside grows; the finale
// bursts the egg, the dragon unfurls its wings and roars, then plays one of four endings.
// Every egg is a different dragon (colour + name: a variable reward), shown on the trophy card.
import { createReadWriteGame } from './read-write.js';
import { createStage, svgEl, trophy } from './scene-kit.js';
import { sfx, burstAt, pick, animate, say } from '../../phonics/engine.js';

const SOUNDS = ['a-e', 'e-e', 'i-e', 'o-e', 'u-e'];
export const DEFAULTS = ['w-cake', 'w-snake', 'w-plane', 'w-wave', 'w-kite', 'w-bike', 'w-slide', 'w-smile',
    'w-bone', 'w-rope', 'w-rose', 'w-globe', 'w-flute', 'w-cube', 'w-tune'];

// Each dragon: name (spoken and shown), kind, body / dark / belly / wing / horn colours and the glow
// of its eyes, fire and the light inside its egg.
export const DRAGONS = [
    { key: 'ember', name: 'Emberclaw', say: 'Ember Claw', kind: 'Fire dragon', main: '#c0392b', dark: '#641e16', belly: '#f5b041', wing: '#922b21', horn: '#f6e7c1', glow: '#ffb142' },
    { key: 'frost', name: 'Frostfang', say: 'Frost Fang', kind: 'Ice dragon', main: '#2e86c1', dark: '#123c5c', belly: '#d6eaf8', wing: '#1f618d', horn: '#ffffff', glow: '#9ff3ff' },
    { key: 'venom', name: 'Venomtail', say: 'Venom Tail', kind: 'Swamp dragon', main: '#1e8449', dark: '#0b3d20', belly: '#d4ef8c', wing: '#145a32', horn: '#f0f3c4', glow: '#d4ff3f' },
    { key: 'storm', name: 'Stormwing', say: 'Storm Wing', kind: 'Thunder dragon', main: '#6c3483', dark: '#2e1437', belly: '#e8daef', wing: '#4a235a', horn: '#f5eef8', glow: '#7df9ff' },
    { key: 'shadow', name: 'Shadowscale', say: 'Shadow Scale', kind: 'Shadow dragon', main: '#2c2c3a', dark: '#0c0c12', belly: '#6c5b7b', wing: '#17171f', horn: '#bdb4c7', glow: '#ff3b5c' },
    { key: 'gold', name: 'Goldhorn', say: 'Gold Horn', kind: 'Treasure dragon', main: '#d4ac0d', dark: '#7d6608', belly: '#fcf3cf', wing: '#9a7d0a', horn: '#ffffff', glow: '#fff3a0' }
];

const ENDINGS = [
    { id: 'fire', text: d => `${d.name} breathes fire!`, spoken: d => `${d.say} breathes fire!` },
    { id: 'fly', text: d => `${d.name} flies over the volcano!`, spoken: d => `${d.say} flies over the volcano!` },
    { id: 'treasure', text: d => `${d.name} finds a treasure hoard!`, spoken: d => `${d.say} finds a treasure hoard!` },
    { id: 'skyfire', text: d => `${d.name} lights up the sky!`, spoken: d => `${d.say} lights up the sky!` }
];

// Crack lines on the egg (egg coordinates: base at 0,0, top at 0,-98), one more per word read.
const CRACKS = [
    'M-8 -92 L-2 -78 L-12 -66 L-2 -52 L-8 -42',
    'M18 -82 L8 -68 L20 -56 L10 -40',
    'M-34 -44 L-20 -36 L-28 -22 L-12 -14',
    'M32 -34 L20 -24 L30 -12 L16 -2'
];

// ---------- Art ----------

// The dragon, facing right, feet on y = 148 in a 200 × 160 box. Wings, head, jaw and flame are
// separate groups so they can move. ids: gradients are named per dragon so several can share a page.
export function dragonArt(d) {
    const g = `dg-${d.key}`;
    const defs = `
        <linearGradient id="${g}-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d.main}"/><stop offset="1" stop-color="${d.dark}"/></linearGradient>
        <linearGradient id="${g}-wing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${d.wing}"/><stop offset="1" stop-color="${d.dark}"/></linearGradient>
        <linearGradient id="${g}-fire" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".15" stop-color="${d.glow}"/><stop offset=".55" stop-color="#ff7a1a"/><stop offset="1" stop-color="#d63031" stop-opacity="0"/></linearGradient>`;
    const line = `stroke="${d.dark}" stroke-width="2.2" stroke-linejoin="round"`;
    const spike = (pts) => `<polygon points="${pts}" fill="${d.horn}" ${line} stroke-width="1.5"/>`;
    // The back wing is fanned out further behind the front one, so both read as wings.
    const wing = (cls, path, ribs, fill) => `
        <g transform="${cls === 'back' ? 'rotate(24 112 78) translate(6 -2)' : 'translate(108 82) scale(1.12) translate(-108 -82)'}">
        <g class="dr-wing ${cls}" style="transform-origin: ${cls === 'back' ? '112px 78px' : '108px 82px'}">
            <path d="${path}" fill="${fill}" ${line}/>
            <path d="${ribs}" fill="none" stroke="${d.dark}" stroke-width="1.6" opacity=".8"/>
        </g></g>`;
    const body = `
        <g class="dr-all">
            ${wing('back', 'M112 78 L104 18 L74 -2 L76 26 L50 26 L64 44 L42 52 L68 64 L86 82 Z', 'M104 18 L86 82 M76 26 L86 82 M64 44 L86 82', d.dark)}
            <path d="M72 102 C52 112 38 130 18 126 C10 124 5 118 3 112 L13 118 C27 120 41 104 63 92 Z" fill="url(#${g}-body)" ${line}/>
            <path d="M6 116 L-8 106 L-2 128 L12 122 Z" fill="${d.horn}" ${line}/>
            ${spike('38,113 34,101 48,108')}${spike('54,104 52,92 64,99')}
            <path d="M72 112 C64 128 66 140 70 148 L90 148 L86 140 C84 130 90 122 94 116 Z" fill="${d.dark}" ${line}/>
            ${spike('86,73 92,58 99,72')}${spike('101,71 108,56 114,72')}${spike('117,75 125,62 128,79')}
            <path d="M64 100 C64 80 84 70 104 72 C124 74 136 86 134 104 C132 120 114 128 96 126 C78 124 64 116 64 100 Z" fill="url(#${g}-body)" ${line}/>
            <path d="M96 124 C112 124 128 116 132 102 L125 100 C121 112 110 118 95 118 Z" fill="${d.belly}" opacity=".9"/>
            <path d="M114 114 C116 128 114 140 118 148 L136 148 L131 140 C129 128 131 118 129 108 Z" fill="url(#${g}-body)" ${line}/>
            <path d="M118 148 l3 4 l3 -4 M125 148 l3 4 l3 -4 M70 148 l3 4 l3 -4 M78 148 l3 4 l3 -4" fill="none" stroke="${d.horn}" stroke-width="2"/>
            ${spike('124,82 114,76 128,72')}${spike('130,66 120,60 134,57')}${spike('137,51 129,43 142,43')}
            <path d="M118 92 C128 74 132 56 140 42 L158 48 C150 60 146 80 132 104 Z" fill="url(#${g}-body)" ${line}/>
            <path d="M130 100 C140 84 145 66 152 52 L157 50 C150 66 144 86 134 104 Z" fill="${d.belly}" opacity=".9"/>
            <g class="dr-head" style="transform-origin: 146px 46px">
                <path d="M148 28 L130 4 L156 23 Z" fill="${d.horn}" ${line} stroke-width="1.5"/>
                <path d="M158 24 L155 -2 L169 22 Z" fill="${d.horn}" ${line} stroke-width="1.5"/>
                <g class="dr-jaw" style="transform-origin: 152px 46px">
                    <path d="M150 46 L190 46 C188 53 180 58 168 58 C158 58 152 54 150 46 Z" fill="${d.dark}" ${line}/>
                    <path d="M170 46 l2.5 5 l2.5 -5 M179 46 l2.5 5 l2.5 -5" fill="${d.horn}" stroke="${d.horn}" stroke-width="1"/>
                </g>
                <path d="M140 30 C148 20 166 20 178 28 L198 36 C200 42 196 46 188 46 L170 47 C160 51 148 51 140 46 C134 40 134 34 140 30 Z" fill="url(#${g}-body)" ${line}/>
                <path d="M152 30 C160 26 170 27 176 31" fill="none" stroke="${d.dark}" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M163 32 L176 34 L166 38 Z" fill="${d.glow}" filter="url(#sk-glow)"/>
                <circle cx="192" cy="38" r="1.8" fill="${d.dark}"/>
                <path class="dr-flame" d="M192 44 C230 22 300 12 360 30 C332 42 332 50 362 64 C300 80 232 70 192 48 Z" fill="url(#${g}-fire)" style="transform-origin: 192px 46px; transform: scale(0)" filter="url(#sk-glow)"/>
            </g>
            ${wing('front', 'M108 82 L94 20 L54 2 L60 30 L30 34 L48 52 L24 62 L56 70 L76 88 Z', 'M94 20 L76 88 M60 30 L76 88 M48 52 L76 88', `url(#${g}-wing)`)}
        </g>`;
    return { defs, body, viewBox: '-14 -14 230 172' };
}

function lair(d) {
    const defs = `
        <linearGradient id="dh-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="260">
            <stop offset="0" stop-color="#05020a"/><stop offset=".55" stop-color="#1d0a1c"/><stop offset=".85" stop-color="#4a1530"/><stop offset="1" stop-color="#8a2a1a"/></linearGradient>
        <linearGradient id="dh-ground" gradientUnits="userSpaceOnUse" x1="0" y1="255" x2="0" y2="420">
            <stop offset="0" stop-color="#1c0b10"/><stop offset="1" stop-color="#040103"/></linearGradient>
        <radialGradient id="dh-egg" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#5b4170"/><stop offset=".55" stop-color="#241631"/><stop offset="1" stop-color="#0d0714"/></radialGradient>
        <radialGradient id="dh-eggglow" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="${d.glow}" stop-opacity=".95"/><stop offset="1" stop-color="${d.glow}" stop-opacity="0"/></radialGradient>
        <radialGradient id="dh-moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd8a8"/><stop offset=".6" stop-color="#ff8a4c" stop-opacity=".55"/><stop offset="1" stop-color="#ff5a1a" stop-opacity="0"/></radialGradient>
        <pattern id="dh-scales" width="16" height="10" patternUnits="userSpaceOnUse"><path d="M0 10 A8 8 0 0 1 16 10 M-8 5 A8 8 0 0 1 8 5 M8 5 A8 8 0 0 1 24 5" fill="none" stroke="#fff" stroke-opacity=".09" stroke-width="1.2"/></pattern>
        <radialGradient id="dh-gold" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#fff3a0"/><stop offset=".5" stop-color="#f1c40f"/><stop offset="1" stop-color="#9a7d0a"/></radialGradient>`;
    const stars = Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 137) % 1400 - 300}" cy="${-260 + ((i * 71) % 300)}" r="${i % 3 ? 1 : 1.6}" fill="#fff" opacity="${0.3 + (i % 4) * 0.15}"/>`).join('');
    const backdrop = `
        <rect x="-1200" y="-1000" width="3200" height="1270" fill="url(#dh-sky)"/>
        ${stars}
        <circle cx="640" cy="64" r="70" fill="url(#dh-moon)"/>
        <circle cx="640" cy="64" r="26" fill="#ffe1c2" opacity=".85"/>
        <path d="M-1200 262 L-1200 170 L-500 150 L-260 120 L-90 175 L0 150 L70 170 L150 140 L230 168 L330 150 L420 176 L520 140 L600 168 L700 136 L800 160 L920 120 L1100 150 L2000 140 L2000 262 Z" fill="#2a0f22"/>
        <g>
            <path d="M30 262 L150 92 L194 92 L320 262 Z" fill="#1d0918"/>
            <path d="M150 92 L194 92 L186 104 L158 104 Z" fill="#ff7a1a" filter="url(#sk-glow-big)"/>
            <path d="M166 100 C160 140 176 170 160 210 M180 100 C186 150 200 180 214 236" fill="none" stroke="#ff5a1a" stroke-width="3.5" filter="url(#sk-glow)" opacity=".9"/>
            <g filter="url(#sk-blur)" opacity=".45"><circle cx="172" cy="70" r="18" fill="#6b3a4a"/><circle cx="190" cy="42" r="24" fill="#5a2e40"/><circle cx="214" cy="10" r="30" fill="#4a2536"/></g>
        </g>
        <path d="M540 262 L620 128 L668 150 L726 104 L840 262 Z" fill="#1a0814"/>
        <path d="M726 104 L700 150 M620 128 L640 170" stroke="#ff7a1a" stroke-width="1.2" opacity=".35"/>
        <rect x="-1200" y="255" width="3200" height="900" fill="url(#dh-ground)"/>
        <path d="M-300 276 L40 268 L120 284 L250 274 M540 282 L650 270 L760 286 L1100 274 M260 300 L360 292 L470 304" fill="none" stroke="#ff6a00" stroke-width="2.5" filter="url(#sk-glow)" opacity=".85"/>
        <g class="dh-hoard" style="transform-origin: 250px 262px; transform: scale(0)">
            <path d="M150 262 C170 220 230 206 260 212 C300 206 340 226 356 262 Z" fill="url(#dh-gold)" stroke="#7d6608" stroke-width="2"/>
            ${[[190, 240], [214, 226], [240, 220], [266, 224], [292, 232], [318, 246], [230, 246], [276, 248], [204, 254], [256, 236]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="4" fill="#ffe066" stroke="#9a7d0a" stroke-width="1.5"/>`).join('')}
            <polygon points="246,206 256,192 266,206 256,216" fill="#e74c3c" stroke="#fff" stroke-width="1"/>
            <polygon points="300,224 308,212 316,224 308,232" fill="#3498db" stroke="#fff" stroke-width="1"/>
            <path d="M206 216 L212 196 L222 206 L230 192 L236 214 Z" fill="#f1c40f" stroke="#9a7d0a" stroke-width="1.5"/>
        </g>`;
    const nestRocks = [[-58, 2, 22], [-36, -6, 18], [40, -4, 20], [60, 2, 24], [-12, 6, 26], [14, 6, 22]]
        .map(([x, y, r]) => `<path d="M${x - r} ${y + 6} L${x - r * 0.6} ${y - r * 0.6} L${x + r * 0.2} ${y - r * 0.8} L${x + r} ${y - r * 0.2} L${x + r * 0.8} ${y + 6} Z" fill="#241018" stroke="${d.glow}" stroke-opacity=".35" stroke-width="1.5"/>`).join('');
    const art = dragonArt(d);
    const actors = `
        <g transform="translate(400 258) scale(1.25)">
            <ellipse cx="0" cy="-6" rx="80" ry="16" fill="${d.glow}" opacity=".18" filter="url(#sk-blur)"/>
            <g class="dh-egg fb-base">
                <ellipse cx="0" cy="-50" rx="37" ry="48" fill="url(#dh-egg)" stroke="#0d0714" stroke-width="3"/>
                <ellipse cx="0" cy="-50" rx="37" ry="48" fill="url(#dh-scales)"/>
                <ellipse class="dh-inner" cx="0" cy="-46" rx="30" ry="40" fill="url(#dh-eggglow)" opacity="0"/>
                <ellipse cx="-13" cy="-72" rx="7" ry="13" fill="#fff" opacity=".14" transform="rotate(-20 -13 -72)"/>
                ${CRACKS.map(c => `<path class="dh-crack" d="${c}" fill="none" stroke="${d.glow}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#sk-glow)" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`).join('')}
            </g>
            ${nestRocks}
        </g>
        <g transform="translate(300 106)"><g class="dh-dragon fb-base" style="opacity: 0">${art.body}</g></g>`;
    return { defs: defs + art.defs, backdrop, actors };
}

const STYLE = `
    .dh-egg.beat { animation: dh-beat 1.1s ease-in-out infinite; }
    @keyframes dh-beat { 0%, 100% { transform: scale(1); } 12% { transform: scale(1.04, 1.03); } 24% { transform: scale(1); } 36% { transform: scale(1.025); } }
    .dh-dragon .dr-all { animation: dh-breathe 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 100%; }
    @keyframes dh-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.015, 1.03); } }
    .dh-dragon.flap .dr-wing { animation: dh-flap .36s ease-in-out infinite alternate; }
    @keyframes dh-flap { from { transform: rotate(-24deg); } to { transform: rotate(28deg); } }
    .dh-flame-on { animation: dh-flicker .12s steps(2) infinite; }
    @keyframes dh-flicker { 50% { opacity: .82; } }
`;

export function initDragonHatch(container, words, onBack) {
    return createReadWriteGame(container, words, onBack, {
        key: 'dragon', theme: 'dragon', title: 'Dragon Hatch', sounds: SOUNDS, defaults: DEFAULTS,
        readPrompt: 'Read it 👀 Find the picture', writePrompt: 'Write it ✏️ The magic e is ready',
        finalePrompt: 'The egg is hatching!',
        again: () => initDragonHatch(container, words, onBack),
        scene(el, shell) {
            const d = pick(DRAGONS);
            const stage = createStage(el, shell, lair(d));
            const style = document.createElement('style');
            style.textContent = STYLE;
            el.appendChild(style);
            stage.embers(26, { area: { x: -100, y: 280, w: 1000 } });
            const egg = stage.$('.dh-egg');
            const inner = stage.$('.dh-inner');
            const drg = stage.$('.dh-dragon');
            const wings = [...drg.querySelectorAll('.dr-wing')];
            const head = drg.querySelector('.dr-head');
            const jaw = drg.querySelector('.dr-jaw');
            const flame = drg.querySelector('.dr-flame');
            const roar = async () => {
                sfx.bigRoar();
                animate(head, [{ transform: 'rotate(0)' }, { transform: 'rotate(-16deg)' }, { transform: 'rotate(-16deg)', offset: 0.8 }, { transform: 'rotate(0)' }], { duration: 1300, fill: 'none' });
                animate(jaw, [{ transform: 'rotate(0)' }, { transform: 'rotate(24deg)' }, { transform: 'rotate(24deg)', offset: 0.8 }, { transform: 'rotate(0)' }], { duration: 1300, fill: 'none' });
                stage.ring(400, 256, { color: d.glow, r: 260, width: 5, ms: 1000 });
                await stage.shake(14, 900);
            };
            return {
                // One word: a crack glows open, the light inside grows, the egg jolts.
                async advance(step) {
                    sfx.slam();
                    const crack = stage.svg.querySelectorAll('.dh-crack')[step - 1];
                    animate(crack, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 450, easing: 'ease-out' });
                    animate(inner, [{ opacity: inner.style.opacity || 0 }, { opacity: Math.min(1, 0.22 * step + 0.1) }], 500);
                    inner.style.opacity = Math.min(1, 0.22 * step + 0.1);
                    stage.flash(d.glow, 450, 0.22);
                    stage.shake(5, 350);
                    burstAt(crack, { colors: [d.glow, '#ff7a1a', '#fff'], count: 14, spread: 90, size: 5 });
                    await animate(egg, [{ transform: 'rotate(0)' }, { transform: 'rotate(-9deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(-4deg)' }, { transform: 'rotate(0)' }], { duration: 650, fill: 'none' });
                    if (step >= 2) egg.classList.add('beat');
                },
                async finale(announce) {
                    const end = pick(ENDINGS);
                    egg.classList.remove('beat');
                    await stage.camera({ x: 240, y: 30, w: 330, h: 240 }, 900);
                    // The egg fights to open...
                    for (let i = 0; i < 3; i++) {
                        sfx.slam();
                        stage.shake(4 + i * 3, 300);
                        await animate(egg, [{ transform: 'rotate(0)' }, { transform: `rotate(${i % 2 ? 12 : -12}deg)` }, { transform: 'rotate(0)' }], { duration: 300, fill: 'none' });
                        await shell.wait(140);
                    }
                    // ...and bursts.
                    stage.flash(d.glow, 700, 0.85);
                    stage.shards(400, 196, { fill: '#241631', stroke: d.glow, count: 10, spread: 170, size: 16 });
                    egg.style.opacity = '0';
                    drg.style.opacity = '1';
                    wings.forEach(w => { w.style.transform = 'rotate(55deg)'; });
                    await animate(drg, [{ transform: 'scale(0.15)', opacity: 0 }, { transform: 'scale(1.08)', opacity: 1 }, { transform: 'scale(1)', opacity: 1 }], { duration: 650, easing: 'cubic-bezier(.3,1.4,.5,1)' });
                    // Wings unfurl, then the roar.
                    sfx.whoosh();
                    await Promise.all(wings.map(w => animate(w, [{ transform: 'rotate(55deg)' }, { transform: 'rotate(-12deg)' }, { transform: 'rotate(0deg)' }], { duration: 650, easing: 'ease-out' })));
                    wings.forEach(w => { w.style.transform = ''; });
                    shell.prompt.textContent = `You hatched ${d.name}!`;
                    say(`You hatched ${d.say}!`);
                    await roar();
                    await shell.wait(700);
                    announce(end.text(d));
                    say(end.spoken(d));
                    if (end.id === 'fire') {
                        stage.camera({ x: 250, y: -20, w: 560, h: 300 }, 700);
                        await shell.wait(400);
                        animate(jaw, [{ transform: 'rotate(0)' }, { transform: 'rotate(22deg)' }], { duration: 250 });
                        for (let i = 0; i < 3; i++) {
                            sfx.flame();
                            flame.classList.add('dh-flame-on');
                            stage.flash('#ff7a1a', 500, 0.3);
                            stage.shake(6, 500);
                            await animate(flame, [{ transform: 'scale(0.1, 0.3)' }, { transform: 'scale(1.05, 1.1)', offset: 0.25 }, { transform: 'scale(1, 1)', offset: 0.8 }, { transform: 'scale(0)' }], { duration: 950, fill: 'none' });
                            burstAt(flame, { colors: [d.glow, '#ff7a1a', '#ffd23f'], count: 12, spread: 120, size: 6 });
                        }
                        flame.classList.remove('dh-flame-on');
                        animate(jaw, [{ transform: 'rotate(22deg)' }, { transform: 'rotate(0)' }], { duration: 250 });
                    } else if (end.id === 'fly') {
                        stage.camera({ x: -60, y: -120, w: 920, h: 420 }, 900);
                        drg.classList.add('flap');
                        sfx.whoosh();
                        await animate(drg, [
                            { transform: 'translate(0, 0) rotate(0)' },
                            { transform: 'translate(-150px, -150px) rotate(-12deg)', offset: 0.25 },
                            { transform: 'translate(-60px, -230px) rotate(6deg)', offset: 0.45 },
                            { transform: 'translate(250px, -190px) rotate(12deg)', offset: 0.7 },
                            { transform: 'translate(120px, -60px) rotate(-6deg)', offset: 0.88 },
                            { transform: 'translate(0, 0) rotate(0)' }
                        ], { duration: 3000, easing: 'ease-in-out', fill: 'none' });
                        drg.classList.remove('flap');
                        sfx.slam();
                        stage.shake(10, 500);
                        stage.ring(400, 256, { color: d.glow, r: 200 });
                    } else if (end.id === 'treasure') {
                        const hoard = stage.$('.dh-hoard');
                        stage.camera({ x: 120, y: -10, w: 470, h: 290 }, 700);
                        sfx.slam();
                        stage.shake(8, 500);
                        await animate(hoard, [{ transform: 'scale(0)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 700, easing: 'ease-out' });
                        for (let i = 0; i < 3; i++) {
                            sfx.coin();
                            burstAt(hoard, { colors: ['#ffe066', '#f1c40f', '#fff', '#e74c3c', '#3498db'], count: 16, spread: 140, size: 6 });
                            await shell.wait(350);
                        }
                        await roar();
                    } else {
                        stage.camera({ x: 180, y: -230, w: 440, h: 500 }, 800);
                        await animate(head, [{ transform: 'rotate(0)' }, { transform: 'rotate(-38deg)' }], { duration: 400 });
                        sfx.flame();
                        const ball = svgEl('g', { filter: 'url(#sk-glow-big)' }, stage.fx);
                        svgEl('circle', { cx: 486, cy: 120, r: 18, fill: d.glow }, ball);
                        svgEl('circle', { cx: 486, cy: 120, r: 9, fill: '#fff' }, ball);
                        await animate(ball, [{ transform: 'translate(0, 0) scale(0.5)' }, { transform: 'translate(-60px, -300px) scale(1.4)' }], { duration: 900, easing: 'ease-in' });
                        ball.remove();
                        sfx.thunder();
                        stage.flash(d.glow, 700, 0.6);
                        stage.burstAtPoint(426, -180, { colors: [d.glow, '#fff', '#ff7a1a', '#ffd23f'], count: 40, spread: 260, size: 7 });
                        stage.ring(426, -180, { color: d.glow, r: 220, squash: 1, width: 6, ms: 1100 });
                        stage.ring(426, -180, { color: '#fff', r: 130, squash: 1, width: 3, ms: 800 });
                        stage.shake(10, 600);
                        await shell.wait(500);
                        stage.burstAtPoint(380, -140, { colors: [d.glow, '#fff'], count: 24, spread: 180, size: 5 });
                        stage.burstAtPoint(480, -200, { colors: ['#ff7a1a', '#fff'], count: 24, spread: 180, size: 5 });
                        await shell.wait(900);
                        animate(head, [{ transform: 'rotate(-38deg)' }, { transform: 'rotate(0)' }], { duration: 500 });
                    }
                    await stage.camera({ x: 240, y: 30, w: 330, h: 240 }, 700);
                    return { emoji: trophy(dragonArt(d), d.name, d.kind), title: end.text(d) };
                }
            };
        }
    });
}
