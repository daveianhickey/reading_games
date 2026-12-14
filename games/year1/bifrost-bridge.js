// Game 8: "Bifrost Bridge" (Norse myths) — read and write wh, ph, ew, oe, au, ey words to light the
// rainbow bridge to Asgard. The read / write loop is the shared engine in read-write.js.
import { createReadWriteGame, ROUNDS } from './read-write.js';
import { sfx, burstAt, pick, animate } from '../../phonics/engine.js';

const SOUNDS = ['wh', 'ph', 'ew', 'oe', 'au', 'ey'];
export const DEFAULTS = ['w-whale', 'w-wheel', 'w-phone', 'w-photo', 'w-dolphin', 'w-stew', 'w-screw', 'w-toe', 'w-doe',
    'w-sauce', 'w-key', 'w-monkey', 'w-donkey', 'w-money', 'w-honey'];
const COLOURS = ['#ff6b6b', '#feca57', '#1dd1a1', '#54a0ff', '#a29bfe'];
const FINALES = [
    { id: 'thunder', text: "Thor's hammer! Thunder BOOM!", emoji: '⚡' },
    { id: 'ravens', text: "Odin's ravens fly hello!", emoji: '🐦' },
    { id: 'horse', text: 'Sleipnir the eight-legged horse gallops by!', emoji: '🐎' },
    { id: 'lights', text: 'The northern lights dance!', emoji: '🌌' }
];

export function initBifrostBridge(container, words, onBack) {
    return createReadWriteGame(container, words, onBack, {
        key: 'norse', theme: 'norse', title: 'Bifrost Bridge', sounds: SOUNDS, defaults: DEFAULTS,
        again: () => initBifrostBridge(container, words, onBack),
        scene(el, shell) {
            el.style.background = 'linear-gradient(180deg, #0c1445 0%, #1e3c72 60%, #2a5298 100%)';
            const segW = 70 / ROUNDS;
            el.innerHTML = `
                <style>
                    .bb-cliff { position: absolute; bottom: 0; width: 14%; height: 45%; background: #2f3542; border-radius: 10px 10px 0 0; }
                    .bb-seg { position: absolute; bottom: 30%; height: 12%; border-radius: 40px 40px 0 0; border: 3px dashed rgba(255,255,255,0.35); border-bottom: none; transition: background .6s, border-color .6s, box-shadow .6s; }
                    .bb-seg.lit { border-style: solid; border-color: #fff; }
                    .bb-viking { position: absolute; bottom: 44%; left: 5%; font-size: clamp(2.2rem, 8vw, 3.2rem); transition: left 1s cubic-bezier(.4,1.3,.5,1); white-space: nowrap; }
                    .bb-viking .shield { font-size: 0.55em; position: relative; left: -0.5em; }
                    .bb-asgard { position: absolute; right: 1%; bottom: 40%; font-size: clamp(2.6rem, 10vw, 4rem); }
                    .bb-cloud { position: absolute; right: 0; bottom: 30%; font-size: clamp(2.6rem, 10vw, 4rem); }
                    .bb-stars { position: absolute; inset: 0; background-image: radial-gradient(2px 2px at 15% 20%, #fff, transparent), radial-gradient(2px 2px at 60% 15%, #fff, transparent), radial-gradient(1px 1px at 35% 40%, #fff, transparent), radial-gradient(1px 1px at 80% 35%, #fff, transparent); }
                    .bb-aurora { position: absolute; inset: 0 0 50% 0; opacity: 0; background: linear-gradient(100deg, transparent 10%, rgba(29,209,161,.6) 30%, rgba(162,155,254,.6) 55%, rgba(29,209,161,.5) 75%, transparent 90%); }
                    .bb-fly { position: absolute; font-size: clamp(2rem, 7vw, 3rem); left: -15%; top: 10%; }
                </style>
                <div class="bb-stars"></div><div class="bb-aurora"></div>
                <div class="bb-cliff" style="left:0"></div>
                ${Array.from({ length: ROUNDS }, (_, i) => `<span class="bb-seg" style="left:${12 + i * segW}%; width:${segW}%"></span>`).join('')}
                <span class="bb-cloud" aria-hidden="true">☁️</span><span class="bb-asgard" aria-label="Asgard">🏰</span>
                <span class="bb-viking" aria-label="Viking">🧔<span class="shield">🛡️</span></span>`;
            const viking = el.querySelector('.bb-viking');
            const segs = [...el.querySelectorAll('.bb-seg')];
            return {
                async advance(step) {
                    const seg = segs[step - 1];
                    const c = COLOURS[(step - 1) % COLOURS.length];
                    seg.classList.add('lit');
                    seg.style.background = c;
                    seg.style.boxShadow = `0 0 18px ${c}`;
                    sfx.spark();
                    burstAt(seg, { colors: [c, '#fff'], count: 10, spread: 80 });
                    sfx.whoosh();
                    viking.style.left = `${8 + step * segW}%`;
                },
                async finale(announce) {
                    const f = pick(FINALES);
                    announce(f.text);
                    if (f.id === 'thunder') {
                        for (let i = 0; i < 3; i++) {
                            el.style.filter = 'brightness(2)'; sfx.slam(); burstAt(el, { chars: ['⚡', '🔨'], count: 8, spread: 200 });
                            await shell.wait(150); el.style.filter = ''; await shell.wait(350);
                        }
                    } else if (f.id === 'ravens' || f.id === 'horse') {
                        const flyer = document.createElement('span');
                        flyer.className = 'bb-fly';
                        flyer.textContent = f.id === 'ravens' ? '🐦🐦' : '🐎';
                        if (f.id === 'horse') flyer.style.top = '30%';
                        el.appendChild(flyer);
                        sfx.whoosh();
                        await animate(flyer, [{ transform: 'translateX(0) scaleX(-1)' }, { transform: `translateX(${el.clientWidth * 1.3 || 600}px) scaleX(-1)` }], { duration: 1800, easing: 'ease-in-out' });
                    } else {
                        sfx.powerUp();
                        await animate(el.querySelector('.bb-aurora'), [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.6 }, { opacity: 1 }], 1600);
                    }
                    burstAt(el.querySelector('.bb-asgard'), { chars: ['🌈', '✨'], count: 12, spread: 120 });
                    return { emoji: f.emoji, title: f.text };
                }
            };
        }
    });
}
