// Game 10: "Dino Dig" — read and write Phase 5 words (ay, ou, ie, ea, oy, ir, ue, aw) to dig a
// dinosaur fossil out of a canyon wall at night. The read / write loop is the shared engine in
// read-write.js; after each word a "sound family" card links the new spelling to one he already
// knows (ay sounds like ai in rain). These eight sounds are on the Dec 2026 school gap sheet
// (docs/curriculum/year1-focus-dec-2026.md).
//
// Look: Dragon Hatch's dark, glowing style (scene-kit.js), in amber. Fireflies drift up all the
// time; each word swings a glowing pickaxe, chips one rock patch away and the bones under it glow.
// The finale crumbles the rock, the skeleton blazes and comes to life as a dinosaur (one of six,
// each with its own name and colours: a variable reward), roars, then plays one of four endings.
import { createReadWriteGame } from './read-write.js';
import { createStage, svgEl, trophy } from './scene-kit.js';
import { sfx, burstAt, pick, animate, say } from '../../phonics/engine.js';

export const SOUNDS = ['ay', 'ou', 'ie', 'ea', 'oy', 'ir', 'ue', 'aw'];
export const DEFAULTS = ['w-hay', 'w-day', 'w-clay', 'w-cloud', 'w-mouth', 'w-shout', 'w-pie', 'w-tie', 'w-fries',
    'w-tea', 'w-leaf', 'w-seal', 'w-boy', 'w-toy', 'w-bird', 'w-shirt', 'w-blue', 'w-clue', 'w-paw', 'w-saw', 'w-straw', 'w-yawn'];

// Each new spelling and a sound he already knows that says the same (Phase 3 / secure ones).
export const FAMILIES = {
    ay: { like: 'ai', word: 'rain' },
    ou: { like: 'ow', word: 'cow' },
    ie: { like: 'igh', word: 'night' },
    ea: { like: 'ee', word: 'tree' },
    oy: { like: 'oi', word: 'coin' },
    ir: { like: 'ur', word: 'turn' },
    ue: { like: 'oo', word: 'moon' },
    aw: { like: 'or', word: 'fork' }
};

// Each dinosaur: name (shown) and say (spoken), kind, body / dark / belly / stripe / bone (claws,
// teeth, horns) colours, the glow of its eyes, and its features (sail, nose horn, brow horns, crest).
export const DINOS = [
    { key: 'rex', name: 'Thunderjaw', say: 'Thunder Jaw', kind: 'Tyrannosaurus', main: '#8e5a2b', dark: '#3e2410', belly: '#e8c58a', stripe: '#5c3415', bone: '#f3e3c3', glow: '#ffb300' },
    { key: 'spino', name: 'Sailback', say: 'Sail Back', kind: 'Spinosaurus', main: '#2e7d5b', dark: '#0f3324', belly: '#c9e7a8', stripe: '#1b5a40', bone: '#f1f5e0', glow: '#7dff9a', sail: '#e0663a' },
    { key: 'cerato', name: 'Hornblade', say: 'Horn Blade', kind: 'Ceratosaurus', main: '#a83a2a', dark: '#4a140c', belly: '#f4c28c', stripe: '#6e1d12', bone: '#fbe6c8', glow: '#ff7043', horn: true },
    { key: 'allo', name: 'Stonebite', say: 'Stone Bite', kind: 'Allosaurus', main: '#6b6f7a', dark: '#262830', belly: '#d8d4c8', stripe: '#3d4049', bone: '#ffffff', glow: '#9fe8ff', brows: true },
    { key: 'dilo', name: 'Frillfang', say: 'Frill Fang', kind: 'Dilophosaurus', main: '#5b3a8a', dark: '#24123d', belly: '#e2c7f0', stripe: '#3a2160', bone: '#f7ecff', glow: '#e66bff', crest: '#ff4fa3' },
    { key: 'amber', name: 'Amberking', say: 'Amber King', kind: 'Golden T. rex', main: '#c8961c', dark: '#5e4106', belly: '#fff1c1', stripe: '#8a6408', bone: '#ffffff', glow: '#fff3a0' }
];

const ENDINGS = [
    { id: 'stomp', text: d => `${d.name} stomps and shakes the canyon!`, spoken: d => `${d.say} stomps and shakes the canyon!` },
    { id: 'run', text: d => `${d.name} races across the canyon!`, spoken: d => `${d.say} races across the canyon!` },
    { id: 'moon', text: d => `${d.name} roars at the moon!`, spoken: d => `${d.say} roars at the moon!` },
    { id: 'volcano', text: d => `${d.name} wakes the volcano!`, spoken: d => `${d.say} wakes the volcano!` }
];

// The four rock patches over the fossil, dug in this order (the skull last: the big reveal).
// Fossil coordinates (the dinosaur's own 240 × 160 box). x, y: where the pickaxe strikes.
const PATCHES = [
    { part: 'tail', x: 40, y: 72, d: 'M-6 54 L30 50 L74 56 L80 78 L64 92 L22 92 L-8 86 Z' },
    { part: 'legs', x: 104, y: 122, d: 'M72 98 L118 96 L134 110 L132 152 L74 152 L70 124 Z' },
    { part: 'ribs', x: 122, y: 74, d: 'M78 44 L126 36 L160 44 L166 70 L152 98 L112 102 L80 94 L74 66 Z' },
    { part: 'skull', x: 196, y: 34, d: 'M152 14 L184 2 L230 10 L236 40 L226 60 L188 62 L158 56 L148 34 Z' }
];

// ---------- Art ----------

const BONE_DARK = '#2a1a0e';

// A bone drawn as a light line with a dark outline (two strokes).
function bone(d, color, w = 4.5) {
    return `<path d="${d}" fill="none" stroke="${BONE_DARK}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// Points along a quadratic curve, for the vertebrae.
function along([x0, y0], [x1, y1], [x2, y2], n) {
    return Array.from({ length: n }, (_, i) => {
        const t = n === 1 ? 0 : i / (n - 1), u = 1 - t;
        return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2];
    });
}

// The fossil skeleton, in the same pose as the living dinosaur, split into the four dig parts.
export function skeletonArt(color = '#efe3c8') {
    const tail = along([4, 76], [40, 62], [84, 64], 9).map(([x, y], i) =>
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(2 + i * 0.45).toFixed(1)}" fill="${color}" stroke="${BONE_DARK}" stroke-width="1.6"/>`).join('');
    const back = along([88, 62], [120, 48], [150, 54], 7);
    const spine = back.map(([x, y]) => `${bone(`M${x.toFixed(1)} ${y.toFixed(1)} l1 -9`, color, 3)}
        <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${color}" stroke="${BONE_DARK}" stroke-width="1.6"/>`).join('');
    const ribs = back.slice(1, 6).map(([x, y], i) => bone(`M${x.toFixed(1)} ${(y + 3).toFixed(1)} C${(x + 8).toFixed(1)} ${(y + 18).toFixed(1)} ${(x + 5).toFixed(1)} ${(y + 32 - i).toFixed(1)} ${(x - 4).toFixed(1)} ${(y + 38 - i * 2).toFixed(1)}`, color, 3.4)).join('');
    const neck = along([152, 52], [164, 48], [170, 36], 3).map(([x, y]) =>
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="${color}" stroke="${BONE_DARK}" stroke-width="1.6"/>`).join('');
    return {
        tail: `<g class="dd-part" data-part="tail">${tail}</g>`,
        legs: `<g class="dd-part" data-part="legs">
            ${bone('M84 72 L92 104 L84 128 L98 146', '#cdbf9f', 4.5)}
            ${bone('M92 66 C86 70 86 80 96 80 C104 80 106 70 100 66 Z', color, 3)}
            ${bone('M96 76 L106 106 L102 128', color, 6)}
            ${bone('M102 128 L120 146 M102 128 L112 148 M102 128 L96 148', color, 3.2)}
            ${bone('M150 78 L158 90 L166 90 M158 90 L162 96', color, 2.6)}</g>`,
        ribs: `<g class="dd-part" data-part="ribs">${spine}${ribs}${neck}</g>`,
        skull: `<g class="dd-part" data-part="skull">
            <path d="M160 24 C174 12 204 12 222 22 L228 34 C222 40 208 42 192 42 L176 46 C164 44 156 36 160 24 Z" fill="${color}" stroke="${BONE_DARK}" stroke-width="2.4" stroke-linejoin="round"/>
            <circle cx="182" cy="27" r="6.5" fill="${BONE_DARK}"/>
            <path d="M198 26 C204 22 212 22 216 27 C212 31 204 32 198 30 Z" fill="${BONE_DARK}"/>
            <path d="M178 46 L224 40 C220 50 202 54 186 54 C178 52 174 49 178 46 Z" fill="${color}" stroke="${BONE_DARK}" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M186 44 l3 5 l3 -5 M196 43 l3 5 l3 -5 M206 42 l3 5 l3 -5 M214 41 l3 5 l3 -5" fill="${color}" stroke="${BONE_DARK}" stroke-width="1.2"/></g>`
    };
}

// The living dinosaur, facing right, feet on y = 150 in a 240 × 160 box. The head, jaw and the
// whole body are separate groups so they can move. Gradients are named per dinosaur.
export function dinoArt(d) {
    const g = `dd-${d.key}`;
    const defs = `
        <linearGradient id="${g}-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d.main}"/><stop offset="1" stop-color="${d.dark}"/></linearGradient>
        ${d.sail ? `<linearGradient id="${g}-sail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${d.sail}"/><stop offset="1" stop-color="${d.dark}"/></linearGradient>` : ''}`;
    const line = `stroke="${d.dark}" stroke-width="2.2" stroke-linejoin="round"`;
    const stripes = [[60, 66], [74, 64], [104, 52], [120, 50], [136, 52]].map(([x, y]) =>
        `<path d="M${x} ${y} l-4 12" stroke="${d.stripe}" stroke-width="4" stroke-linecap="round" opacity=".8"/>`).join('');
    const sail = d.sail ? `
        <path d="M88 60 C92 30 108 10 124 8 C140 10 154 30 154 54 Z" fill="url(#${g}-sail)" ${line}/>
        <path d="M98 58 L104 26 M112 54 L116 14 M126 52 L126 12 M140 54 L138 22" stroke="${d.dark}" stroke-width="1.8" opacity=".75"/>` : '';
    const body = `
        <g class="dd-all">
            ${sail}
            <path d="M96 84 C90 100 92 118 84 128 L82 148 L98 148 L96 130 C104 118 108 100 104 86 Z" fill="${d.dark}" ${line}/>
            <path d="M90 66 C62 62 32 64 2 76 C30 80 62 88 92 92 Z" fill="url(#${g}-body)" ${line}/>
            <path d="M80 62 C92 48 128 44 150 54 C164 62 164 84 152 96 C132 108 98 106 82 96 C72 86 72 70 80 62 Z" fill="url(#${g}-body)" ${line}/>
            <path d="M96 100 C114 106 138 104 152 94 L150 88 C136 98 114 100 98 96 Z" fill="${d.belly}" opacity=".9"/>
            ${stripes}
            <path d="M150 80 L160 92 L168 92 M160 92 L163 98" fill="none" stroke="${d.dark}" stroke-width="4" stroke-linecap="round"/>
            <path d="M100 82 C92 100 96 116 106 122 L102 146 L124 146 L120 122 C128 110 126 92 118 82 Z" fill="url(#${g}-body)" ${line}/>
            <path d="M102 146 l4 5 l4 -5 M110 146 l4 5 l4 -5 M84 148 l3 4 l3 -4" fill="none" stroke="${d.bone}" stroke-width="2"/>
            <path d="M146 58 C154 48 158 40 164 32 L180 40 C172 50 166 60 160 72 Z" fill="url(#${g}-body)" ${line}/>
            <g class="dd-head" style="transform-origin: 170px 40px">
                ${d.crest ? `<path d="M168 22 C174 2 188 -4 194 6 C186 8 180 14 178 24 Z M186 18 C194 0 206 -2 210 8 C202 10 196 14 194 22 Z" fill="${d.crest}" ${line} stroke-width="1.6"/>` : ''}
                ${d.brows ? `<path d="M176 20 L180 8 L188 19 Z" fill="${d.bone}" ${line} stroke-width="1.4"/>` : ''}
                ${d.horn ? `<path d="M206 16 L212 0 L218 16 Z" fill="${d.bone}" ${line} stroke-width="1.4"/>` : ''}
                <g class="dd-jaw" style="transform-origin: 178px 44px">
                    <path d="M176 42 L224 40 C220 50 202 56 186 56 C178 54 172 50 176 42 Z" fill="${d.dark}" ${line}/>
                    <path d="M188 42 l2.5 5 l2.5 -5 M198 41 l2.5 5 l2.5 -5 M208 41 l2.5 5 l2.5 -5" fill="${d.bone}" stroke="${d.bone}" stroke-width="1"/>
                </g>
                <path d="M158 26 C172 12 204 12 222 22 L230 34 C226 40 212 42 196 42 L178 46 C164 46 154 38 158 26 Z" fill="url(#${g}-body)" ${line}/>
                <path d="M200 42 l2 4 l2 -4 M210 41 l2 4 l2 -4 M218 40 l2 4 l2 -4" fill="${d.bone}" stroke="${d.bone}" stroke-width="1"/>
                <path d="M176 22 C182 18 190 18 194 21" fill="none" stroke="${d.dark}" stroke-width="2.6" stroke-linecap="round"/>
                <circle cx="185" cy="27" r="4.2" fill="${d.glow}" filter="url(#sk-glow)"/>
                <circle cx="186" cy="27" r="1.6" fill="${d.dark}"/>
                <circle cx="222" cy="28" r="1.5" fill="${d.dark}"/>
            </g>
        </g>`;
    return { defs, body, viewBox: '-10 -14 250 172' };
}

// Where the fossil sits on the stage (design units), and its size.
const FOSSIL = { x: 232, y: 54, s: 1.4 };

function canyon(d) {
    const defs = `
        <linearGradient id="dd-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="260">
            <stop offset="0" stop-color="#03040c"/><stop offset=".5" stop-color="#151230"/><stop offset=".8" stop-color="#40213a"/><stop offset="1" stop-color="#8a4a1e"/></linearGradient>
        <linearGradient id="dd-ground" gradientUnits="userSpaceOnUse" x1="0" y1="255" x2="0" y2="420">
            <stop offset="0" stop-color="#2a1608"/><stop offset="1" stop-color="#060302"/></linearGradient>
        <linearGradient id="dd-rock" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="262">
            <stop offset="0" stop-color="#7a4e2c"/><stop offset=".5" stop-color="#5a361c"/><stop offset="1" stop-color="#36200f"/></linearGradient>
        <radialGradient id="dd-moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3d6"/><stop offset=".6" stop-color="#ffcf7a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient>
        <radialGradient id="dd-lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe082" stop-opacity=".9"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient>
        <radialGradient id="dd-amber" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${d.glow}" stop-opacity=".9"/><stop offset="1" stop-color="${d.glow}" stop-opacity="0"/></radialGradient>
        <linearGradient id="dd-lava" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset=".4" stop-color="#ff9f1a"/><stop offset="1" stop-color="#d63031"/></linearGradient>`;
    const stars = Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 149) % 1400 - 300}" cy="${-260 + ((i * 67) % 300)}" r="${i % 3 ? 1 : 1.6}" fill="#fff" opacity="${0.3 + (i % 4) * 0.15}"/>`).join('');
    const fern = (x, s, flip = 1) => `<g transform="translate(${x} 262) scale(${s * flip} ${s})" fill="#0b0604">
        <path d="M0 0 C-2 -30 2 -60 0 -80 L3 -80 C5 -60 3 -30 4 0 Z"/>
        ${[-80, -66, -52].map(y => `<path d="M2 ${y} C-20 ${y - 14} -44 ${y - 4} -58 ${y + 12} C-40 ${y + 2} -20 ${y + 2} 2 ${y + 6} Z M2 ${y} C24 ${y - 14} 46 ${y - 4} 60 ${y + 12} C42 ${y + 2} 22 ${y + 2} 2 ${y + 6} Z"/>`).join('')}</g>`;
    const strata = [92, 122, 152, 184, 216, 244].map((y, i) =>
        `<path d="M196 ${y} C260 ${y - 6} 330 ${y + 6} 400 ${y} C470 ${y - 6} 540 ${y + 6} 604 ${y}" fill="none" stroke="${i % 2 ? '#3e2412' : '#8a5a32'}" stroke-width="${i % 2 ? 2 : 3}" opacity=".7"/>`).join('');
    const backdrop = `
        <rect x="-1200" y="-1000" width="3200" height="1270" fill="url(#dd-sky)"/>
        ${stars}
        <g class="dd-moon"><circle cx="660" cy="52" r="74" fill="url(#dd-moon)"/><circle cx="660" cy="52" r="26" fill="#fff1d0" opacity=".9"/></g>
        <path d="M-1200 262 L-1200 160 L-400 150 L-200 120 L-120 120 L-60 160 L30 170 L120 150 L700 166 L760 120 L880 118 L940 150 L1200 140 L2000 150 L2000 262 Z" fill="#26120c"/>
        <g class="dd-volcano">
            <path d="M-110 262 L20 96 L64 96 L190 262 Z" fill="#1d0c08"/>
            <path d="M20 96 L64 96 L58 106 L26 106 Z" fill="#ff7a1a" filter="url(#sk-glow-big)"/>
            <path d="M36 104 C30 140 44 170 28 210 M50 104 C56 150 70 180 84 236" fill="none" stroke="#ff5a1a" stroke-width="3" filter="url(#sk-glow)" opacity=".85"/>
            <g filter="url(#sk-blur)" opacity=".4"><circle cx="44" cy="74" r="16" fill="#6b3a4a"/><circle cx="58" cy="46" r="22" fill="#5a2e40"/><circle cx="80" cy="16" r="28" fill="#4a2536"/></g>
            <path class="dd-lava" d="M42 96 C20 40 60 20 44 -40 C80 10 64 60 42 96 Z" fill="url(#dd-lava)" filter="url(#sk-glow-big)" style="transform-origin: 42px 96px; transform: scale(0)"/>
        </g>
        <path d="M640 262 L700 150 L800 140 L860 262 Z" fill="#1f0e08"/>
        <rect x="-1200" y="255" width="3200" height="900" fill="url(#dd-ground)"/>
        ${fern(150, 0.9)}${fern(176, 0.6, -1)}${fern(640, 1.05, -1)}${fern(676, 0.7)}${fern(-40, 1.1)}${fern(860, 1)}
        <g class="dd-wall">
            <path d="M196 262 L196 72 C240 52 320 44 400 46 C480 44 560 52 604 72 L604 262 Z" fill="url(#dd-rock)" stroke="#1c0f07" stroke-width="3"/>
            ${strata}
        </g>
        <g class="dd-lantern" transform="translate(626 262)">
            <circle cx="0" cy="-108" r="60" fill="url(#dd-lamp)" opacity=".55"/>
            <path d="M-3 0 L-3 -100 L3 -100 L3 0 Z M3 -100 L18 -100 L18 -96 L3 -96 Z" fill="#3a2312"/>
            <path d="M12 -96 L12 -90 M6 -90 L18 -90 L20 -74 L4 -74 Z" fill="#ffd54f" stroke="#3a2312" stroke-width="2" filter="url(#sk-glow)"/>
        </g>
        <g transform="translate(172 262)"><path d="M0 0 L8 -26 L16 0 Z M-12 0 L20 0" fill="#5a3a1c" stroke="#1c0f07" stroke-width="2"/></g>`;
    const sk = skeletonArt();
    const art = dinoArt(d);
    const patches = PATCHES.map(p => `
        <g class="dd-patch" data-part="${p.part}">
            <path d="${p.d}" fill="#6a4224" stroke="#1c0f07" stroke-width="2"/>
            <path d="${p.d}" fill="none" stroke="#9a6a3e" stroke-width="1.2" stroke-dasharray="6 5" opacity=".7"/>
        </g>`).join('');
    const actors = `
        <g transform="translate(${FOSSIL.x} ${FOSSIL.y}) scale(${FOSSIL.s})">
            <ellipse class="dd-amberglow" cx="120" cy="80" rx="130" ry="80" fill="url(#dd-amber)" opacity="0"/>
            <g class="dd-fossil">${sk.tail}${sk.legs}${sk.ribs}${sk.skull}</g>
            <g class="dd-patches">${patches}</g>
            <g class="dd-pick" style="opacity: 0">
                <g class="dd-pick-swing" style="transform-origin: 0px 0px">
                    <path d="M0 0 L-6 -40" stroke="#6d4524" stroke-width="5" stroke-linecap="round"/>
                    <path d="M-22 -40 C-10 -50 8 -48 16 -38 L-6 -44 Z" fill="#cfd8dc" stroke="#263238" stroke-width="2" filter="url(#sk-glow)"/>
                </g>
            </g>
        </g>
        <g transform="translate(${FOSSIL.x} ${FOSSIL.y}) scale(${FOSSIL.s})"><g class="dd-dino fb-base" style="opacity: 0">${art.body}</g></g>`;
    return { defs: defs + art.defs, backdrop, actors };
}

const STYLE = `
    .dd-part { transition: filter .5s; }
    .dd-part.lit { filter: drop-shadow(0 0 4px var(--dd-glow)) drop-shadow(0 0 10px var(--dd-glow)); }
    .dd-fossil.pulse { animation: dd-pulse 1.2s ease-in-out infinite; }
    @keyframes dd-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .78; } }
    .dd-dino .dd-all { animation: dd-breathe 2.2s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 100%; }
    @keyframes dd-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.012, 1.028); } }
    .dd-dino.run .dd-all { animation: dd-run .28s ease-in-out infinite alternate; }
    @keyframes dd-run { from { transform: translateY(0) rotate(-2deg); } to { transform: translateY(-7px) rotate(2deg); } }
    @media (prefers-reduced-motion: reduce) { .dd-fossil.pulse, .dd-dino .dd-all, .dd-dino.run .dd-all { animation: none; } }
`;

export function initDinoDig(container, words, onBack) {
    return createReadWriteGame(container, words, onBack, {
        key: 'dino', theme: 'dino', title: 'Dino Dig', sounds: SOUNDS, defaults: DEFAULTS, families: FAMILIES,
        readPrompt: 'Read it 👀 Find the picture', writePrompt: 'Write it ✏️ Fill in the letters',
        finalePrompt: 'The fossil is waking up!',
        again: () => initDinoDig(container, words, onBack),
        scene(el, shell) {
            const d = pick(DINOS);
            const stage = createStage(el, shell, canyon(d));
            const style = document.createElement('style');
            style.textContent = STYLE;
            el.appendChild(style);
            el.style.setProperty('--dd-glow', d.glow);
            // Fireflies over the ferns.
            stage.embers(22, { area: { x: -100, y: 270, w: 1000 }, colors: ['#ffe082', '#c6ff6b', '#ffb300'], rise: 160, size: [1, 2.4] });
            const fossil = stage.$('.dd-fossil');
            const glowEl = stage.$('.dd-amberglow');
            const pickEl = stage.$('.dd-pick');
            const swing = stage.$('.dd-pick-swing');
            const dino = stage.$('.dd-dino');
            const head = dino.querySelector('.dd-head');
            const jaw = dino.querySelector('.dd-jaw');
            const toStage = (x, y) => [FOSSIL.x + x * FOSSIL.s, FOSSIL.y + y * FOSSIL.s];
            const roar = async (ms = 1300) => {
                sfx.bigRoar();
                animate(head, [{ transform: 'rotate(0)' }, { transform: 'rotate(-14deg)' }, { transform: 'rotate(-14deg)', offset: 0.8 }, { transform: 'rotate(0)' }], { duration: ms, fill: 'none' });
                animate(jaw, [{ transform: 'rotate(0)' }, { transform: 'rotate(26deg)' }, { transform: 'rotate(26deg)', offset: 0.8 }, { transform: 'rotate(0)' }], { duration: ms, fill: 'none' });
                stage.ring(...toStage(200, 40), { color: d.glow, r: 240, width: 5, ms: 1000 });
                await stage.shake(14, 900);
            };
            return {
                // One word: the pickaxe swings, a rock patch breaks away and the bones under it glow.
                async advance(step) {
                    const p = PATCHES[step - 1];
                    if (!p) return;
                    const patch = stage.svg.querySelector(`.dd-patch[data-part="${p.part}"]`);
                    const part = stage.svg.querySelector(`.dd-part[data-part="${p.part}"]`);
                    pickEl.setAttribute('transform', `translate(${p.x + 14} ${p.y - 4})`);
                    pickEl.style.opacity = '1';
                    await animate(swing, [{ transform: 'rotate(-70deg)' }, { transform: 'rotate(10deg)' }], { duration: 260, easing: 'ease-in' });
                    sfx.slam();
                    const [sx, sy] = toStage(p.x, p.y);
                    stage.shards(sx, sy, { fill: '#6a4224', stroke: '#2a1608', count: 9, spread: 110, size: 11 });
                    stage.burstAtPoint(sx, sy, { colors: [d.glow, '#ffe082', '#fff'], count: 14, spread: 90, size: 5 });
                    stage.flash(d.glow, 450, 0.2);
                    stage.shake(5, 350);
                    animate(patch, [{ opacity: 1 }, { opacity: 0 }], { duration: 450 }).then(() => { patch.style.display = 'none'; });
                    part.classList.add('lit');
                    animate(glowEl, [{ opacity: glowEl.style.opacity || 0 }, { opacity: Math.min(0.85, 0.18 * step + 0.08) }], 500);
                    glowEl.style.opacity = Math.min(0.85, 0.18 * step + 0.08);
                    await animate(swing, [{ transform: 'rotate(10deg)' }, { transform: 'rotate(-30deg)' }], { duration: 300, easing: 'ease-out' });
                    pickEl.style.opacity = '0';
                    if (step >= 3) fossil.classList.add('pulse');
                },
                async finale(announce) {
                    const end = pick(ENDINGS);
                    fossil.classList.remove('pulse');
                    stage.svg.querySelectorAll('.dd-patch').forEach(x => { x.style.display = 'none'; });
                    stage.svg.querySelectorAll('.dd-part').forEach(x => x.classList.add('lit'));
                    await stage.camera({ x: 200, y: 20, w: 420, h: 260 }, 900);
                    // The rock fights to let go...
                    for (let i = 0; i < 3; i++) {
                        sfx.slam();
                        stage.shake(4 + i * 3, 300);
                        stage.flash(d.glow, 340, 0.15 + i * 0.1);
                        await shell.wait(380);
                    }
                    // ...the canyon wall crumbles and the bones come to life.
                    stage.flash(d.glow, 700, 0.85);
                    stage.shards(400, 150, { fill: '#6a4224', stroke: d.glow, count: 14, spread: 220, size: 18 });
                    fossil.style.opacity = '0';
                    glowEl.style.opacity = '0';
                    const wall = stage.$('.dd-wall');
                    stage.shards(260, 120, { fill: '#7a4e2c', stroke: '#1c0f07', count: 8, spread: 160, size: 16 });
                    stage.shards(540, 120, { fill: '#5a361c', stroke: '#1c0f07', count: 8, spread: 160, size: 16 });
                    animate(wall, [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(40px)' }], { duration: 700, easing: 'ease-in' }).then(() => { wall.style.opacity = '0'; });
                    dino.style.opacity = '1';
                    await animate(dino, [{ transform: 'scale(0.6)', opacity: 0 }, { transform: 'scale(1.06)', opacity: 1 }, { transform: 'scale(1)', opacity: 1 }], { duration: 700, easing: 'cubic-bezier(.3,1.4,.5,1)' });
                    shell.prompt.textContent = `You found ${d.name}!`;
                    say(`You found ${d.say}!`);
                    await roar();
                    await shell.wait(700);
                    announce(end.text(d));
                    say(end.spoken(d));
                    if (end.id === 'stomp') {
                        stage.camera({ x: 150, y: -10, w: 520, h: 300 }, 700);
                        for (let i = 0; i < 3; i++) {
                            await animate(dino, [{ transform: 'translateY(0)' }, { transform: 'translateY(-22px)' }], { duration: 260, easing: 'ease-out' });
                            await animate(dino, [{ transform: 'translateY(-22px)' }, { transform: 'translateY(0)' }], { duration: 160, easing: 'ease-in' });
                            sfx.slam();
                            stage.shake(12, 500);
                            stage.ring(...toStage(110, 150), { color: d.glow, r: 260, width: 5 });
                            stage.shards(...toStage(100, 148), { fill: '#5a361c', stroke: '#2a1608', count: 7, spread: 140, size: 9 });
                            await shell.wait(200);
                        }
                        await roar();
                    } else if (end.id === 'run') {
                        stage.camera({ x: -80, y: -60, w: 960, h: 380 }, 900);
                        dino.classList.add('run');
                        sfx.whoosh();
                        await animate(dino, [
                            { transform: 'translate(0, 0) scale(1, 1)' },
                            { transform: 'translate(300px, 0) scale(1, 1)', offset: 0.35 },
                            { transform: 'translate(300px, 0) scale(-1, 1)', offset: 0.4 },
                            { transform: 'translate(-300px, 0) scale(-1, 1)', offset: 0.8 },
                            { transform: 'translate(-300px, 0) scale(1, 1)', offset: 0.85 },
                            { transform: 'translate(0, 0) scale(1, 1)' }
                        ], { duration: 3200, easing: 'linear', fill: 'none' });
                        dino.classList.remove('run');
                        sfx.slam();
                        stage.shake(10, 500);
                        await roar();
                    } else if (end.id === 'moon') {
                        stage.camera({ x: 260, y: -60, w: 520, h: 340 }, 800);
                        await animate(head, [{ transform: 'rotate(0)' }, { transform: 'rotate(-32deg)' }], { duration: 400 });
                        for (let i = 0; i < 2; i++) {
                            sfx.bigRoar();
                            animate(jaw, [{ transform: 'rotate(0)' }, { transform: 'rotate(28deg)' }, { transform: 'rotate(28deg)', offset: 0.8 }, { transform: 'rotate(0)' }], { duration: 1100, fill: 'none' });
                            stage.ring(660, 52, { color: d.glow, r: 160, squash: 1, width: 5, ms: 1000 });
                            stage.ring(660, 52, { color: '#fff', r: 90, squash: 1, width: 3, ms: 800 });
                            stage.flash('#fff3d6', 600, 0.3);
                            await stage.shake(8, 900);
                        }
                        stage.burstAtPoint(660, 52, { colors: [d.glow, '#fff', '#ffe082'], count: 30, spread: 200, size: 6 });
                        await shell.wait(600);
                        animate(head, [{ transform: 'rotate(-32deg)' }, { transform: 'rotate(0)' }], { duration: 500 });
                    } else {
                        const lava = stage.$('.dd-lava');
                        await stage.camera({ x: -120, y: -120, w: 820, h: 400 }, 900);
                        await roar();
                        sfx.thunder();
                        stage.flash('#ff7a1a', 700, 0.5);
                        stage.shake(12, 900);
                        await animate(lava, [{ transform: 'scale(0)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }], { duration: 700, easing: 'ease-out' });
                        for (let i = 0; i < 3; i++) {
                            sfx.flame();
                            stage.burstAtPoint(42, -20, { colors: ['#fff3a0', '#ff9f1a', '#d63031'], count: 26, spread: 200, size: 7 });
                            await shell.wait(450);
                        }
                        animate(lava, [{ transform: 'scale(1)' }, { transform: 'scale(0)' }], { duration: 900 });
                    }
                    await stage.camera({ x: 200, y: 20, w: 420, h: 260 }, 700);
                    return { emoji: trophy(dinoArt(d), d.name, d.kind), title: end.text(d) };
                }
            };
        }
    });
}
