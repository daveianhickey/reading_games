// Game 9: "Bot Lab" — read and write soft c, y (baby) and al words to build a robot, one part per word.
// The read / write loop is the shared engine in read-write.js.
import { createReadWriteGame, ROUNDS } from './read-write.js';
import { sfx, burstAt, pick, animate } from '../../phonics/engine.js';

const SOUNDS = ['c', 'y-baby', 'al'];
export const DEFAULTS = ['w-city', 'w-rice', 'w-pencil', 'w-face', 'w-mice', 'w-baby', 'w-puppy', 'w-bunny', 'w-teddy',
    'w-pony', 'w-walk', 'w-talk', 'w-chalk', 'w-wall'];
const PAINTS = ['#e17055', '#0984e3', '#00b894', '#6c5ce7', '#fdcb6e'];
const FINALES = [
    { id: 'disco', text: 'Robo disco dance!', emoji: '🪩' },
    { id: 'rocket', text: 'Rocket boots! Whoosh!', emoji: '🚀' },
    { id: 'puppy', text: 'A robot puppy comes to play!', emoji: '🐕' },
    { id: 'lasers', text: 'Laser light show!', emoji: '🔦' }
];
// Parts in build order: legs, body, arms, head.
const PARTS = ['legs', 'body', 'arms', 'head'];

export function initBotLab(container, words, onBack) {
    return createReadWriteGame(container, words, onBack, {
        key: 'lab', theme: 'lab', title: 'Bot Lab', sounds: SOUNDS, defaults: DEFAULTS,
        again: () => initBotLab(container, words, onBack),
        scene(el, shell) {
            const paint = pick(PAINTS);
            el.style.background = 'linear-gradient(180deg, #dfe6e9 0%, #b2bec3 70%, #636e72 100%)';
            el.innerHTML = `
                <style>
                    .bl-bench { position: absolute; left: 0; right: 0; bottom: 0; height: 14%; background: #2d3436; }
                    .bl-bot { position: absolute; left: 50%; bottom: 14%; translate: -50% 0; width: 90px; height: 80%; }
                    .bl-bot > div { position: absolute; left: 50%; translate: -50% 0; background: ${paint}; border: 3px solid #2d3436; opacity: 0.12; transition: opacity .4s; }
                    .bl-bot > div.on { opacity: 1; }
                    .bl-legs { bottom: 0; width: 46px; height: 20%; border-radius: 4px; background: repeating-linear-gradient(90deg, ${paint} 0 16px, transparent 16px 26px) !important; border: none !important; }
                    .bl-body { bottom: 20%; width: 56px; height: 34%; border-radius: 8px; }
                    .bl-arms { bottom: 34%; width: 88px; height: 10%; border-radius: 6px; z-index: -1; }
                    .bl-head { bottom: 56%; width: 44px; height: 28%; border-radius: 10px; }
                    .bl-head::before, .bl-head::after { content: ''; position: absolute; top: 35%; width: 9px; height: 9px; border-radius: 50%; background: #fff; box-shadow: 0 0 6px #74b9ff; }
                    .bl-head::before { left: 20%; } .bl-head::after { right: 20%; }
                    .bl-tools { position: absolute; left: 4%; bottom: 16%; font-size: clamp(1.4rem, 5vw, 2rem); }
                    .bl-extra { position: absolute; bottom: 14%; font-size: clamp(2rem, 7vw, 3rem); }
                </style>
                <div class="bl-bench"></div>
                <span class="bl-tools" aria-hidden="true">🔧🔩</span>
                <div class="bl-bot" aria-label="Robot being built">${PARTS.map(p => `<div class="bl-${p}"></div>`).join('')}</div>`;
            const bot = el.querySelector('.bl-bot');
            return {
                async advance(step) {
                    const part = bot.querySelector(`.bl-${PARTS[Math.min(step, ROUNDS) - 1]}`);
                    part.classList.add('on');
                    sfx.clink();
                    burstAt(part, { chars: ['⚙️', '✨'], count: 8, spread: 70 });
                    await animate(part, [{ transform: 'translateY(-30px)' }, { transform: 'translateY(0)' }], { duration: 400, fill: 'none', easing: 'ease-out' });
                },
                async finale(announce) {
                    const f = pick(FINALES);
                    sfx.powerUp();
                    announce(f.text);
                    if (f.id === 'disco') {
                        for (let i = 0; i < 4; i++) {
                            el.style.background = `linear-gradient(180deg, ${pick(PAINTS)}, #2d3436)`;
                            await animate(bot, [{ rotate: '0deg' }, { rotate: i % 2 ? '-14deg' : '14deg' }, { rotate: '0deg' }], 350);
                            sfx.tick();
                        }
                    } else if (f.id === 'rocket') {
                        burstAt(bot, { chars: ['🔥', '💨'], count: 12, spread: 90 });
                        sfx.whoosh();
                        await animate(bot, [{ transform: 'translateY(0)' }, { transform: 'translateY(-90px)' }, { transform: 'translateY(0)' }], { duration: 1400, easing: 'ease-in-out' });
                    } else if (f.id === 'puppy') {
                        const pup = document.createElement('span');
                        pup.className = 'bl-extra';
                        pup.textContent = '🐕';
                        pup.style.left = '-10%';
                        el.appendChild(pup);
                        await animate(pup, [{ left: '-10%' }, { left: '62%' }], { duration: 1200, easing: 'ease-out' });
                        burstAt(pup, { chars: ['❤️', '🦴'], count: 8, spread: 80 });
                    } else {
                        for (let i = 0; i < 3; i++) { burstAt(bot, { colors: ['#ff7675', '#74b9ff', '#55efc4', '#ffeaa7'], count: 18, spread: 220, size: 6 }); sfx.zap(); await shell.wait(400); }
                    }
                    return { emoji: f.emoji, title: f.text };
                }
            };
        }
    });
}
