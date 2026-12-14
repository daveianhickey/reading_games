// Game 7: "Dragon Hatch" — read and write magic e words (a-e, e-e, i-e, o-e, u-e) to hatch a dragon egg.
// The read / write loop is the shared engine in read-write.js (Goat Boat's loop for many sounds).
import { createReadWriteGame } from './read-write.js';
import { sfx, burstAt, pick, animate } from '../../phonics/engine.js';

const SOUNDS = ['a-e', 'e-e', 'i-e', 'o-e', 'u-e'];
export const DEFAULTS = ['w-cake', 'w-snake', 'w-plane', 'w-wave', 'w-kite', 'w-bike', 'w-slide', 'w-smile',
    'w-bone', 'w-rope', 'w-rose', 'w-globe', 'w-flute', 'w-cube', 'w-tune'];
// Every egg hatches a different dragon (variable reward): colour and finale are both random.
const DRAGONS = [
    { name: 'red', hue: 140 }, { name: 'blue', hue: 200 }, { name: 'purple', hue: 250 }, { name: 'gold', hue: 300 }, { name: 'green', hue: 0 }
];
const FINALES = [
    { id: 'fire', text: 'dragon breathes fire!', emoji: '🔥' },
    { id: 'fly', text: 'dragon flies round the mountain!', emoji: '🐉' },
    { id: 'sneeze', text: 'dragon sneezes sparkles! Achoo!', emoji: '✨' },
    { id: 'treasure', text: 'dragon finds treasure!', emoji: '💰' }
];
// Crack lines, one more per word read.
const CRACKS = ['M40 38 L48 46 L42 54', 'M60 30 L54 42 L62 50 L56 58', 'M30 62 L40 66 L36 76 L46 80', 'M64 64 L58 72 L66 78 L60 88'];

export function initDragonHatch(container, words, onBack) {
    return createReadWriteGame(container, words, onBack, {
        key: 'dragon', theme: 'dragon', title: 'Dragon Hatch', sounds: SOUNDS, defaults: DEFAULTS,
        readPrompt: 'Read it 👀 Find the picture', writePrompt: 'Write it ✏️ The magic e is ready',
        again: () => initDragonHatch(container, words, onBack),
        scene(el, shell) {
            const dragon = pick(DRAGONS);
            el.style.background = 'linear-gradient(180deg, #2d1b4e 0%, #6b2d5c 55%, #e17055 100%)';
            el.innerHTML = `
                <style>
                    .dh-mtn { position: absolute; bottom: 0; width: 46%; height: 80%; background: #3d2352; clip-path: polygon(0 100%, 50% 0, 100% 100%); }
                    .dh-lava { position: absolute; left: 0; right: 0; bottom: 0; height: 12%; background: repeating-linear-gradient(90deg, #ff7a1a 0 18px, #ffb142 18px 36px); }
                    .dh-nest { position: absolute; left: 50%; bottom: 8%; translate: -50% 0; width: clamp(90px, 20vw, 120px); }
                    .dh-egg { display: block; width: 100%; transform-origin: 50% 90%; }
                    .dh-egg path { stroke: #2d1b4e; stroke-width: 3; fill: none; stroke-linecap: round; opacity: 0; transition: opacity .4s; }
                    .dh-egg path.on { opacity: 1; }
                    .dh-dragon { position: absolute; left: 50%; bottom: 14%; translate: -50% 0; font-size: clamp(3.4rem, 12vw, 5rem); filter: hue-rotate(${dragon.hue}deg); opacity: 0; }
                    .dh-gems { position: absolute; left: 4%; bottom: 14%; display: flex; gap: 4px; font-size: clamp(1.2rem, 4vw, 1.6rem); }
                </style>
                <div class="dh-mtn" style="left:-8%"></div><div class="dh-mtn" style="right:-10%; height: 65%"></div>
                <div class="dh-lava"></div>
                <div class="dh-gems" aria-hidden="true"></div>
                <div class="dh-nest" aria-label="Dragon egg">
                    <svg class="dh-egg" viewBox="0 0 100 110" aria-hidden="true">
                        <ellipse cx="50" cy="60" rx="34" ry="44" fill="#fff3d6" stroke="#2d1b4e" stroke-width="3"/>
                        <circle cx="38" cy="40" r="5" fill="#ff9ff3"/><circle cx="62" cy="70" r="6" fill="#74b9ff"/><circle cx="44" cy="84" r="4" fill="#55efc4"/>
                        ${CRACKS.map(d => `<path d="${d}"/>`).join('')}
                        <rect x="8" y="96" width="84" height="12" rx="6" fill="#8d6e63"/>
                    </svg>
                </div>
                <div class="dh-dragon" aria-hidden="true">🐉</div>`;
            const egg = el.querySelector('.dh-egg');
            const drg = el.querySelector('.dh-dragon');
            return {
                async advance(step) {
                    sfx.slam();
                    egg.querySelectorAll('path')[step - 1]?.classList.add('on');
                    el.querySelector('.dh-gems').textContent = '💎'.repeat(step);
                    burstAt(egg, { chars: ['✨', '🔥'], count: 8, spread: 90 });
                    await animate(egg, [{ rotate: '0deg' }, { rotate: '-12deg' }, { rotate: '10deg' }, { rotate: '-6deg' }, { rotate: '0deg' }], { duration: 700, fill: 'none' });
                },
                async finale(announce) {
                    const f = pick(FINALES);
                    const title = `A ${dragon.name} ${f.text}`;
                    sfx.roar();
                    burstAt(egg, { chars: ['🥚', '✨'], count: 14, spread: 140 });
                    egg.style.opacity = '0.15';
                    drg.style.opacity = '1';
                    await animate(drg, [{ transform: 'scale(0.2)' }, { transform: 'scale(1.3)' }, { transform: 'scale(1)' }], 700);
                    announce(title);
                    if (f.id === 'fire') {
                        for (let i = 0; i < 3; i++) { burstAt(drg, { chars: ['🔥'], count: 10, spread: 180 }); sfx.whoosh(); await shell.wait(450); }
                    } else if (f.id === 'fly') {
                        sfx.whoosh();
                        await animate(drg, [{ transform: 'translate(0,0)' }, { transform: 'translate(120px,-60px) rotate(15deg)' }, { transform: 'translate(-140px,-50px) rotate(-15deg)' }, { transform: 'translate(0,0)' }], { duration: 1600, easing: 'ease-in-out' });
                    } else if (f.id === 'sneeze') {
                        await animate(drg, [{ transform: 'scale(1)' }, { transform: 'scale(1.2,0.8)' }, { transform: 'scale(0.9,1.2)' }, { transform: 'scale(1)' }], 600);
                        sfx.spark();
                        burstAt(drg, { chars: ['✨', '⭐', '🌟'], count: 20, spread: 200 });
                    } else {
                        sfx.coin();
                        burstAt(drg, { chars: ['💰', '💎', '👑'], count: 16, spread: 170 });
                        await animate(drg, [{ transform: 'translateY(0)' }, { transform: 'translateY(-30px)' }, { transform: 'translateY(0)' }], 600);
                    }
                    return { emoji: f.emoji, title };
                }
            };
        }
    });
}
