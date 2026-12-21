// Torch Quest: screens (map, level, power-down, flag) and the word-gate plates.
// Design: docs/torch-quest-design.md. Rules live in run.js / mastery.js / gates.js;
// the scrolling game is runner.js. Plates are real buttons laid over the canvas.
import { say, sfx, unlockSticker, reducedMotion } from '../phonics/engine.js';
import { rollCrate, STICKER_FALLBACK_BOLTS } from './rewards.js';
import { LEVELS, WORLDS, worldItems, speechRate } from './content.js';
import { loadState, saveState, itemState, isRusty, inForge, isLevelUnlocked, isWorldUnlocked, bossDoor, doorGoal, worldStars, totalStars, finishLevel, failLevel, TIERS, TICKS_TO_PROMOTE } from './mastery.js';
import { unlikeWords } from './gates.js';
import { createRun, createTapGuard, MAX_HEARTS, CHECKPOINT_AFTER, TURBO_STREAK, RAMP_STREAK } from './run.js';
import { buildCourse } from './level.js';
import { createGame, VIEW } from './runner.js';
import { STORY, storyWords, bare } from './story.js';
import { robotSVG } from '../stories/robots.js';

// Bolts for a Quest Log check found with help (a first-time right answer opens the crate instead).
export const CHECK_BOLTS = 5;

// A Quest Log check picture: an emoji, or robot:<id> / vehicle:<id> from the cast.
function checkPicture(opt) {
    const m = /^(robot|vehicle):(\w+)$/.exec(opt);
    return m ? `<span class="tq-check-bot">${robotSVG(m[2], { mode: m[1], title: false })}</span>` : `<span class="tq-check-emoji">${opt}</span>`;
}

// Say a word, slower when it has a near-sound partner (tool / tall) so the vowel is clearer.
const sayWord = w => say(w, { rate: speechRate(w) });

const TIER_EMOJI = ['⚙️', '🟫', '⬜', '🟨'];

const CSS = `
.tq-root { position: fixed; inset: 0; z-index: 50; background: #141826; color: #fff; font-family: 'Outfit', sans-serif;
  display: flex; align-items: center; justify-content: center; overflow: auto; touch-action: manipulation; user-select: none; -webkit-user-select: none; }
/* dvh = the screen height you can actually see: on phones 100vh includes the space behind the
   address bar, which pushed the top of the game (hearts, Turbo meter) off screen. */
.tq-stage { position: relative; width: min(100vw, calc(100vh * 16 / 9)); width: min(100vw, calc(100dvh * 16 / 9)); aspect-ratio: 16 / 9; container-type: inline-size; overflow: hidden; background: #2b3a67; }
.tq-canvas { width: 100%; height: 100%; display: block; image-rendering: pixelated; image-rendering: crisp-edges; }
.tq-hud { position: absolute; top: 0; left: 0; right: 0; display: flex; align-items: center; gap: 1.4cqw; padding: 1.5cqw 2cqw; font-size: 4cqw; font-weight: 800; pointer-events: none; text-shadow: 0 2px 0 rgba(0,0,0,.5); }
.tq-hud button { pointer-events: auto; }
.tq-x { width: 7cqw; height: 7cqw; min-width: 40px; min-height: 40px; border-radius: 1.5cqw; border: 0; background: rgba(0,0,0,.45); color: #fff; font-size: 3.5cqw; font-weight: 800; cursor: pointer; }
.tq-hearts { white-space: nowrap; }
.tq-hearts span { display: inline-block; transition: transform .2s; }
.tq-hearts .lost { filter: grayscale(1) brightness(.5); transform: scale(.8); }
.tq-pips { flex: 1; min-width: 0; display: flex; justify-content: center; align-items: center; gap: .7cqw; }
.tq-bolts { white-space: nowrap; flex: none; }
.tq-pip { width: 2.6cqw; height: 2.6cqw; flex: none; border-radius: .6cqw; background: rgba(255,255,255,.25); border: .4cqw solid rgba(0,0,0,.35); }
.tq-pip.ok { background: #7CFC8A; } .tq-pip.no { background: #ff5d5d; } .tq-pip.now { background: #ffd23f; }
.tq-pipflag { font-size: 3cqw; }
.tq-gate { position: absolute; inset: 13% 0 auto 0; display: flex; flex-direction: column; align-items: center; gap: 2cqw; }
.tq-gate[hidden], .tq-overlay[hidden] { display: none; }
.tq-prompt { min-height: 11cqw; display: flex; align-items: center; justify-content: center; }
.tq-speak { width: 9cqw; height: 9cqw; min-width: 64px; min-height: 64px; border-radius: 50%; border: .6cqw solid #1d2433; background: #ffd23f; font-size: 5cqw; cursor: pointer; box-shadow: 0 .8cqw 0 #b8860b; }
.tq-flash { background: #0d1b12; color: #7CFC8A; border: .8cqw solid #59627a; border-radius: 2cqw; padding: 0 6cqw; font: 700 8cqw 'Andika', 'Outfit', sans-serif; min-width: 30cqw; text-align: center; }
.tq-plates { display: flex; gap: 3cqw; justify-content: center; width: 92%; }
.tq-plates .tq-plate { flex: 0 1 26cqw; min-width: 0; font-size: var(--fs, 7cqw); white-space: nowrap; overflow: hidden; }
/* Every plate in a gate has the same box and the same font size, so neither gives the length away. */
.tq-plate { min-width: 24cqw; min-height: max(72px, 13cqw); padding: 0 3cqw; border-radius: 2cqw; border: .7cqw solid #1d2433; background: #f4f1e8; color: #1d2433;
  font: 700 7.5cqw 'Andika', 'Outfit', sans-serif; cursor: pointer; box-shadow: 0 1.2cqw 0 #8d8a80; transition: transform .15s, opacity .2s, background .2s; }
.tq-plate.locked { opacity: .55; }
.tq-plate.right, .tq-plate.reveal { background: #7CFC8A; transform: scale(1.08); }
.tq-plate.wrong { background: #ff8a80; transform: translateY(40%) rotate(8deg); opacity: .35; }
.tq-plates .tq-plate.listen { font-size: 7cqw; }
.tq-plate.picked { background: #ffd23f; transform: translateY(-6%); box-shadow: 0 1.2cqw 0 #b8860b; }
.tq-pickrow { min-height: 0; display: flex; justify-content: center; }
.tq-pick { font: 800 5cqw 'Outfit', sans-serif; padding: 1.5cqw 5cqw; border-radius: 99px; border: .6cqw solid #1d2433; background: #7CFC8A; color: #1d2433; cursor: pointer; box-shadow: 0 1cqw 0 #2e8b3a; }
.tq-read-hint { margin: 0; font-size: 3.6cqw; font-weight: 800; text-shadow: 0 2px 0 rgba(0,0,0,.6); }
.tq-msg { font-size: 4.5cqw; font-weight: 800; min-height: 6cqw; text-shadow: 0 2px 0 rgba(0,0,0,.6); }
.tq-overlay { position: absolute; inset: 0; background: rgba(13,16,28,.88); display: flex; flex-direction: column; align-items: center; justify-content: center; justify-content: safe center; gap: 2cqw; padding: 3cqw; text-align: center; overflow: auto; }
.tq-overlay h2 { font-size: 6cqw; margin: 0; color: #ffd23f; }
.tq-overlay p { font-size: 3cqw; margin: 0; font-weight: 600; }
.tq-stars { font-size: 9cqw; letter-spacing: 1cqw; }
.tq-row { display: flex; gap: 2cqw; flex-wrap: wrap; justify-content: center; }
.tq-btn { min-height: max(56px, 9cqw); padding: 0 4cqw; border-radius: 2cqw; border: .5cqw solid #1d2433; background: #ffd23f; color: #1d2433; font: 800 3.6cqw 'Outfit', sans-serif; cursor: pointer; box-shadow: 0 .9cqw 0 #b8860b; }
.tq-btn.alt { background: #aab3c5; box-shadow: 0 .9cqw 0 #59627a; }
.tq-story { max-width: 90cqw; gap: 1.2cqw 1.4cqw; align-items: center; }
.tq-story .tq-word { min-height: max(48px, 6.6cqw); font-size: 4.6cqw; padding: 0 1.8cqw; }
.tq-story-emoji { font-size: 6cqw; line-height: 1; }
.tq-checking .tq-story .tq-word { font-size: 3.4cqw; min-height: max(44px, 5cqw); }
.tq-checking h2 { display: none; }
.tq-check-opt { width: 17cqw; height: 13cqw; min-height: 64px; border-radius: 2cqw; border: .6cqw solid #1d2433; background: #f4f1e8; cursor: pointer; display: flex; align-items: center; justify-content: center; padding: .8cqw; }
.tq-check-opt.right { border-color: #2ecc71; box-shadow: 0 0 2cqw #2ecc71; }
.tq-check-emoji { font-size: 8cqw; line-height: 1; }
.tq-check-bot { display: block; width: 100%; height: 100%; }
.tq-check-bot svg { width: 100%; height: 100%; display: block; }
.tq-ask { padding: .4cqw 1.4cqw; }
.tq-story + p { font-size: 2.6cqw; }
.tq-log { list-style: none; padding: 0; margin: 0 0 16px; display: flex; flex-direction: column; gap: 10px; }
.tq-log li { display: flex; align-items: center; gap: 12px; background: rgba(255,255,255,.08); border-radius: 12px; padding: 10px 14px; }
.tq-log .tq-say { flex: none; width: 52px; height: 52px; border-radius: 50%; border: 0; background: #ffd23f; font-size: 24px; cursor: pointer; }
.tq-log p { margin: 0; font: 700 22px 'Andika', 'Outfit', sans-serif; text-align: left; }
.tq-log small { display: block; font: 600 14px 'Outfit', sans-serif; opacity: .7; }
.tq-word { min-height: max(56px, 8cqw); padding: 0 3cqw; border-radius: 1.5cqw; border: .5cqw solid #1d2433; background: #f4f1e8; color: #1d2433; font: 700 5cqw 'Andika', 'Outfit', sans-serif; cursor: pointer; }
.tq-map { width: min(100vw, 900px); padding: 16px; margin: auto; }
.tq-map h1 { font-size: clamp(28px, 6vw, 48px); margin: 0; color: #ffd23f; text-shadow: 0 4px 0 #9c1f1a; }
.tq-map h2 { font-size: clamp(18px, 3.5vw, 26px); margin: 4px 0 16px; color: #aab3c5; }
.tq-top { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
.tq-top .tq-btn, .tq-map .tq-btn { font-size: 18px; min-height: 56px; padding: 0 20px; border-width: 3px; border-radius: 12px; box-shadow: 0 5px 0 #59627a; }
.tq-tally { margin-left: auto; font-size: 22px; font-weight: 800; white-space: nowrap; }
.tq-top .tq-btn { white-space: nowrap; padding: 0 14px; }
.tq-levels { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; margin-bottom: 20px; }
.tq-level { width: 150px; min-height: 130px; border-radius: 14px; border: 4px solid #1d2433; background: #e8402f; color: #fff; font: 800 22px 'Outfit', sans-serif; cursor: pointer; box-shadow: 0 6px 0 #9c1f1a; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; }
.tq-level[disabled] { background: #59627a; box-shadow: 0 6px 0 #2a2d48; cursor: default; }
.tq-level small { font-size: 15px; font-weight: 600; }
.tq-path { color: #59627a; font-size: 28px; }
.tq-wall { display: flex; flex-wrap: wrap; gap: 8px; }
.tq-block { position: relative; min-width: 76px; padding: 10px 12px; border-radius: 6px; border: 3px solid rgba(0,0,0,.45); font: 700 22px 'Andika', 'Outfit', sans-serif; color: #1d2433; text-align: center; }
.tq-block small { display: block; font: 600 11px 'Outfit', sans-serif; opacity: .8; }
.tq-block.t0 { background: #8a8f9c; } .tq-block.t1 { background: #d98b4a; } .tq-block.t2 { background: #dfe6ee; } .tq-block.t3 { background: #ffd23f; box-shadow: 0 0 10px #ffd23f; }
.tq-block.new { background: #2a2d48; color: #59627a; }
.tq-block.rusty::after { content: ''; position: absolute; inset: 0; border-radius: 3px; background: repeating-linear-gradient(45deg, rgba(139,69,19,.55) 0 6px, transparent 6px 14px); }
.tq-note { font-size: 15px; color: #aab3c5; margin-top: 14px; font-weight: 600; }
.tq-plates.four { gap: 2cqw; } .tq-plates.four .tq-plate { flex-basis: 21cqw; padding: 0 1cqw; }
.tq-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
.tq-compare { display: flex; gap: 4cqw; justify-content: center; margin-top: 1cqw; font: 700 5cqw 'Andika', 'Outfit', sans-serif; }
.tq-compare span { background: rgba(0,0,0,.55); border-radius: 1.2cqw; padding: .4cqw 2cqw; }
.tq-compare .no { color: #ff8a80; } .tq-compare .yes { color: #7CFC8A; }
.tq-compare b { text-decoration: underline; text-decoration-thickness: .6cqw; text-underline-offset: .8cqw; }
.tq-sentence { background: #f4f1e8; color: #1d2433; border: .7cqw solid #1d2433; border-radius: 2cqw; padding: 1cqw 3cqw; font: 700 5.5cqw 'Andika', 'Outfit', sans-serif; display: flex; align-items: center; gap: 2cqw; }
.tq-sentence .gap { display: inline-block; min-width: 14cqw; border-bottom: .8cqw solid #e8402f; margin: 0 1cqw; }
.tq-fuse { position: absolute; left: 20%; right: 20%; top: 12.5cqw; height: 1.6cqw; border-radius: 1cqw; background: rgba(0,0,0,.4); overflow: hidden; }
.tq-fuse[hidden] { display: none; }
.tq-fuse span { display: block; height: 100%; width: 100%; background: linear-gradient(90deg, #ff5d5d, #ffd23f); transform-origin: left; }
.tq-bosshp { display: flex; align-items: center; gap: .6cqw; font-size: 3cqw; }
.tq-bosshp i { width: 2cqw; height: 3cqw; background: #6c3fb5; border: .3cqw solid #1d2433; border-radius: .4cqw; }
.tq-bosshp i.gone { background: rgba(255,255,255,.15); }
.tq-world { border-radius: 18px; padding: 14px 16px 18px; margin-bottom: 16px; border: 4px solid rgba(255,255,255,.12); }
.tq-world.locked { opacity: .55; }
.tq-world h2 { margin: 0 0 10px; color: #fff; display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.tq-world h2 small { font-size: 15px; font-weight: 600; color: #e9edf5; opacity: .85; }
.tq-world .tq-levels { gap: 10px; margin-bottom: 6px; }
.tq-world .tq-level { width: 96px; min-height: 92px; font-size: 18px; }
.tq-world .tq-level span:last-child { font-size: 15px; }
.tq-world .tq-level.boss { width: 132px; background: #3b2170; box-shadow: 0 6px 0 #1c112e; }
.tq-world .tq-level.boss[disabled] { background: #2a2d48; }
.tq-world .tq-path { font-size: 20px; }
.tq-door { font-size: 15px; font-weight: 700; color: #e9edf5; margin: 6px 0 0; }
.tq-door b { color: #ffd23f; }
.tq-door .ok { color: #7CFC8A; }
.tq-door-hint { font-size: 15px; font-weight: 600; color: #e9edf5; margin: 4px 0 0; }
.tq-wall-title { font-size: 16px; font-weight: 700; color: #aab3c5; margin: 10px 0 6px; }
.tq-block.goal { outline: 3px dashed #ffd23f; outline-offset: 2px; }
.tq-block.goal::before { content: '🎯'; position: absolute; top: -10px; right: -8px; font-size: 14px; }
.tq-goal { background: rgba(255,210,63,.12); border: .4cqw solid #ffd23f; border-radius: 2cqw; padding: 1cqw 2cqw; display: flex; flex-direction: column; align-items: center; gap: 1cqw; }
.tq-goal p { font-size: 2.8cqw; }
.tq-goal .tq-wall { justify-content: center; gap: 1cqw; }
.tq-goal .tq-block { min-width: 0; padding: .6cqw 1.6cqw; font-size: 3.4cqw; }
.tq-goal .tq-block small { font-size: 1.8cqw; }
.tq-goalbadge { position: absolute; top: 1.5cqw; left: calc(50% + 6cqw); background: #ffd23f; color: #1d2433; border-radius: 1.5cqw; padding: .4cqw 1.4cqw; font: 800 2.6cqw 'Outfit', sans-serif; box-shadow: 0 .5cqw 0 #b8860b; white-space: nowrap; }
.tq-goalbadge[hidden] { display: none; }
@media (orientation: portrait) { .tq-goalbadge { top: 4cqw; left: calc(50% + 10cqw); font-size: 3.6cqw; } }
.tq-w-scrap { background: linear-gradient(120deg, #2b3a67, #8d4a2a); } .tq-w-rain { background: linear-gradient(120deg, #3d4650, #5f7d95); }
.tq-w-park { background: linear-gradient(120deg, #0b1026, #1f3a24); } .tq-w-port { background: linear-gradient(120deg, #1f6f8b, #52524f); }
.tq-w-storm { background: linear-gradient(120deg, #1a0f2e, #5d318a); }
.tq-w-peak { background: linear-gradient(120deg, #3b1a4f, #c0632f); }
.tq-w-fossil { background: linear-gradient(120deg, #7a2e4a, #ec8a3c 60%, #b07a45); }
.tq-new { background: rgba(79,209,255,.15); border: 3px solid #4fd1ff; border-radius: 12px; padding: 8px 12px; margin: 0 0 10px; font-size: 16px; font-weight: 700; }
.tq-learn { font: 700 14cqw 'Andika', 'Outfit', sans-serif; color: #fff; }
.tq-plate.hint { box-shadow: 0 0 0 1cqw #ffd23f, 0 1.2cqw 0 #8d8a80; }
.tq-turbo { position: relative; display: flex; align-items: center; gap: .4cqw; font-size: 3cqw; }
.tq-turbo i { width: 2cqw; height: 3cqw; border-radius: .5cqw; background: rgba(255,255,255,.2); border: .3cqw solid rgba(0,0,0,.4); }
.tq-turbo i.on { background: #ffd23f; }
.tq-turbo.go i { background: #ff7a1a; box-shadow: 0 0 1.2cqw #ffd23f; }
.tq-turbo i.ramp { border-color: #4fd1ff; }
.tq-turbo i.ramp.on, .tq-turbo.go i.ramp.on { background: #4fd1ff; box-shadow: 0 0 1.2cqw #4fd1ff; }
.tq-turbo.go i.ramp:not(.on) { background: rgba(255,255,255,.2); box-shadow: none; }
.tq-turbo b { display: none; position: absolute; left: 0; top: 100%; font-size: 2.4cqw; color: #ffd23f; letter-spacing: .2cqw; }
.tq-turbo.go b { display: inline; animation: tq-pulse .5s ease-in-out infinite alternate; }
@keyframes tq-pulse { from { transform: scale(1); } to { transform: scale(1.15); } }
.tq-anvil { position: relative; display: flex; flex-direction: column; align-items: center; gap: 1cqw; }
.tq-anvil .tq-block { font-size: 7cqw; min-width: 30cqw; padding: 2cqw 4cqw; transition: background .4s, box-shadow .4s, transform .1s; }
.tq-anvil .tq-block.hit { transform: translateY(1cqw) scale(.96); }
.tq-anvil .base { width: 34cqw; height: 4cqw; background: #2a2d48; border-radius: 1cqw 1cqw 0 0; box-shadow: inset 0 .8cqw 0 #59627a; }
.tq-anvil .tq-block.t1 { box-shadow: 0 0 3cqw #d98b4a; } .tq-anvil .tq-block.t2 { box-shadow: 0 0 3cqw #dfe6ee; }
.tq-anvil .tq-block.t3 { box-shadow: 0 0 5cqw #ffd23f, 0 0 10cqw #ff7a1a; }
.tq-hits { font-size: 4cqw; letter-spacing: 1cqw; }
.tq-spark { position: absolute; left: 50%; top: 40%; width: 1.2cqw; height: 1.2cqw; border-radius: 50%; background: #ffd23f; pointer-events: none; animation: tq-spark .6s ease-out forwards; }
@keyframes tq-spark { to { transform: translate(var(--dx), var(--dy)); opacity: 0; } }
.tq-crate { width: 26cqw; height: 22cqw; border: .8cqw solid #6e4520; border-radius: 1.5cqw; background: repeating-linear-gradient(90deg, #b5793a 0 5cqw, #a06a30 5cqw 6cqw);
  display: flex; align-items: center; justify-content: center; font: 800 10cqw 'Outfit', sans-serif; color: #ffd23f; text-shadow: 0 .6cqw 0 #6e4520; cursor: pointer; animation: tq-wobble 1.2s ease-in-out infinite; }
@keyframes tq-wobble { 0%, 80%, 100% { transform: rotate(0); } 85% { transform: rotate(-6deg); } 90% { transform: rotate(6deg); } 95% { transform: rotate(-3deg); } }
.tq-prize { font-size: 14cqw; animation: tq-pop .5s ease-out; }
@keyframes tq-pop { from { transform: scale(.2) translateY(10cqw); opacity: 0; } to { transform: scale(1); opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .tq-crate, .tq-turbo.go b, .tq-prize { animation: none; } .tq-spark { display: none; } }
.tq-turn { display: none; }
@media (orientation: portrait) {
  .tq-turn { display: block; }
  /* Portrait phone: the game sits at the top and the word gate gets the empty space below it,
     so nothing covers Torch or the progress bar, and plates are big, full-width buttons. */
  .tq-root { align-items: flex-start; padding-top: max(12px, 6vh); padding-top: max(12px, 6dvh); }
  .tq-stage { overflow: visible; }
  .tq-gate { inset: calc(100% + 5cqw) 0 auto 0; gap: 3.5cqw; }
  .tq-speak { width: 16cqw; height: 16cqw; font-size: 8cqw; }
  .tq-flash { font-size: 12cqw; }
  .tq-sentence { font-size: 7cqw; }
  .tq-plates, .tq-plates.four { flex-direction: column; align-items: center; gap: 3cqw; }
  .tq-plates .tq-plate, .tq-plates.four .tq-plate { flex: none; width: 76cqw; min-height: 17cqw; font-size: var(--fs-tall, 10cqw); }
  .tq-msg { font-size: 6cqw; text-align: center; }
  .tq-compare { font-size: 8cqw; }
  .tq-fuse { top: calc(56.25cqw + 1cqw); left: 12%; right: 12%; height: 2.2cqw; }
  .tq-overlay { position: fixed; }
  .tq-story .tq-word { font-size: 7.5cqw; min-height: 12cqw; padding: 0 2.5cqw; }
  .tq-story-emoji { font-size: 10cqw; }
  .tq-story + p { font-size: 4.2cqw; }
  .tq-checking .tq-story .tq-word { font-size: 5.5cqw; min-height: 8cqw; }
  .tq-check-opt { width: 26cqw; height: 22cqw; }
}
@media (prefers-reduced-motion: reduce) { .tq-plate, .tq-hearts span { transition: none; } }
`;

function ensureStyles() {
    if (document.getElementById('tq-styles')) return;
    const style = document.createElement('style');
    style.id = 'tq-styles';
    style.textContent = CSS;
    document.head.appendChild(style);
}

// Which letters of a and b differ (by edit-distance alignment). Returns [aMarks, bMarks].
export function letterDiff(a, b) {
    const n = a.length, m = b.length;
    const d = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: m + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    const am = Array(n).fill(true), bm = Array(m).fill(true);
    let i = n, j = m;
    while (i > 0 || j > 0) {
        if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) {
            if (a[i - 1] !== b[j - 1]) { am[i - 1] = false; bm[j - 1] = false; }
            i--; j--;
        } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) { am[i - 1] = false; i--; }
        else { bm[j - 1] = false; j--; }
    }
    return [am, bm];
}

function compareHTML(picked, word) {
    const [pm, wm] = letterDiff(picked, word);
    const mark = (w, marks) => [...w].map((ch, k) => (marks[k] ? ch : `<b>${ch}</b>`)).join('');
    return `<div class="tq-compare" aria-hidden="true"><span class="no">✗ ${mark(picked, pm)}</span><span class="yes">✓ ${mark(word, wm)}</span></div>`;
}

const starText = n => '★'.repeat(n) + '☆'.repeat(3 - n);

// opts (tests): lockMs, readLockMs, sentenceLockMs, feedbackMs, autoJump, rng, now, autoStart
export function initTorchQuest(container, words, onBack, opts = {}) {
    ensureStyles();
    const lockMs = opts.lockMs ?? 800;
    const feedbackMs = opts.feedbackMs ?? 1400;
    const rng = opts.rng || Math.random;
    const now = opts.now || (() => Date.now());
    const state = loadState();
    const timers = new Set();
    let alive = true;
    let game = null;
    let keyHandler = null;

    const later = (fn, ms) => {
        const id = setTimeout(() => { timers.delete(id); if (alive) fn(); }, ms);
        timers.add(id);
    };
    const stopLevel = () => { timers.forEach(clearTimeout); timers.clear(); game?.stop(); game = null; keyHandler = null; };
    const onKey = e => { if (alive && keyHandler) keyHandler(e); };
    document.addEventListener('keydown', onKey);
    function leave() {
        stopLevel();
        alive = false;
        document.removeEventListener('keydown', onKey);
        try { window.speechSynthesis?.cancel(); } catch (e) { /* ignore */ }
        onBack();
    }

    // ---------- Map ----------

    // showWord: show the word even before he has met it (the level card lists it anyway).
    function blockHTML(item, goal = null, showWord = false) {
        const met = !!state.items[item.id] || showWord;
        const it = itemState(state, item.id);
        return `<div class="tq-block ${met ? `t${it.tier}` : 'new'} ${isRusty(state, item.id, now()) ? 'rusty' : ''} ${met && goal?.ids.has(item.id) ? 'goal' : ''}">
            ${met ? item.word : '?'}<small>${met ? `${TIERS[it.tier]}${inForge(state, item.id, now()) ? ' · in the forge' : ` ${'●'.repeat(it.ticks)}${'○'.repeat(TICKS_TO_PROMOTE - it.ticks)}`}` : '&nbsp;'}</small>
        </div>`;
    }

    // The boss door as a checklist: met parts get a ✓, and a hint says what to do next.
    function doorHTML(door, wi) {
        const world = WORLDS[wi];
        const part = (met, text) => met ? `<span class="ok">✓ ${text}</span>` : `<b>${text}</b>`;
        const levelsOk = door.levelsDone >= door.levels, starsOk = door.stars >= door.needStars, blocksOk = door.blocks >= door.needBlocks;
        const goal = doorGoal(state, wi, now());
        let hint = '';
        if (!levelsOk) hint = `Finish all ${door.levels} ${world.name} levels.`;
        else if (!starsOk) hint = `Play ${world.name} levels again for more stars.`;
        else if (!blocksOk) {
            hint = goal && goal.growToday === 0
                ? `🎯 Come back tomorrow: today's ${world.name} blocks are in the forge.`
                : `🎯 Play ${world.name} levels again to turn its word blocks ${TIERS[door.tier]} (the 🎯 blocks below). A block goes up one step a day.`;
        }
        return `<p class="tq-door">Boss door: ${part(levelsOk, levelsOk ? `${door.levels} levels` : `${door.levelsDone}/${door.levels} levels`)} · ${part(starsOk, starsOk ? `${door.needStars} ⭐` : `${door.stars}/${door.needStars} ⭐`)} · ${part(blocksOk, `${Math.min(door.blocks, door.needBlocks)}/${door.needBlocks} ${TIER_EMOJI[door.tier]} ${TIERS[door.tier]} blocks`)}</p>
            ${hint ? `<p class="tq-door-hint">${hint}</p>` : ''}`;
    }

    function worldHTML(world, wi) {
        if (!isWorldUnlocked(wi, state)) {
            return `<section class="tq-world locked tq-w-${world.theme}"><h2>🔒 World ${wi + 1} · ${world.name} <small>Beat ${WORLDS[wi - 1].boss.name} to open</small></h2></section>`;
        }
        const door = bossDoor(state, wi);
        const stages = LEVELS.map((l, i) => ({ l, i })).filter(({ l }) => l.worldIndex === wi);
        return `<section class="tq-world tq-w-${world.theme}" data-world="${wi}">
            <h2>${world.emoji} World ${wi + 1} · ${world.name} <small>⭐ ${worldStars(state, wi)}</small></h2>
            ${world.intro ? `<p class="tq-new">${world.intro}</p>` : ''}
            <div class="tq-levels">
                ${stages.map(({ l, i }, k) => {
                    const open = isLevelUnlocked(i, state);
                    const stars = state.levels[l.id]?.stars || 0;
                    const label = l.boss ? `👾 ${l.name}` : l.name.replace('Level ', '');
                    return `${k ? '<span class="tq-path">➜</span>' : ''}
                    <button class="tq-level ${l.boss ? 'boss' : ''}" data-level="${i}" ${open ? '' : 'disabled'} aria-label="${l.boss ? `Boss ${l.name}` : l.name}${open ? `, ${stars} stars` : ', locked'}">
                        ${open ? `<span>${label}</span><span>${starText(stars)}</span>` : l.boss ? `<span>🔒 ${l.name}</span>` : `<span>🔒</span><small>${l.needStars} ⭐</small>`}
                    </button>`;
                }).join('')}
            </div>
            ${door.open || (state.levels[LEVELS[stages.at(-1).i].id]?.stars) ? '' : doorHTML(door, wi)}
        </section>`;
    }

    function showMap() {
        stopLevel();
        const openWorlds = WORLDS.map((w, i) => i).filter(i => isWorldUnlocked(i, state));
        container.innerHTML = `
            <div class="tq-root"><div class="tq-map">
                <div class="tq-top">
                    <button class="tq-btn alt" id="tq-back">← Back</button>
                    ${storySoFar().length ? '<button class="tq-btn alt" id="tq-log" aria-label="Story so far">📜 Story</button>' : ''}
                    <span class="tq-tally" aria-label="${totalStars(state)} stars, ${state.bolts || 0} bolts">⭐ ${totalStars(state)} &nbsp; 🔩 ${state.bolts || 0}</span>
                </div>
                <h1>Torch Quest</h1>
                ${WORLDS.map(worldHTML).join('')}
                <h2>My word blocks</h2>
                ${openWorlds.map(wi => {
                    // One labelled row per world, so he can see which blocks count for which boss door.
                    const goal = doorGoal(state, wi, now());
                    return `<div class="tq-wall-title">${WORLDS[wi].emoji} World ${wi + 1} · ${WORLDS[wi].name}${goal ? ` · 🎯 ${goal.have}/${goal.need} ${TIERS[goal.tier]} for ${goal.boss}` : ''}</div>
                        <div class="tq-wall" style="margin-bottom: 10px">${worldItems(wi).map(i => blockHTML(i, goal)).join('')}</div>`;
                }).join('')}
                <p class="tq-note">Grown-ups: a block goes up one step after 3 right answers, and only once a day. Each boss door needs blocks at a certain step, so the later worlds take several days of short play. Progress is saved in this browser on this device.</p>
                <p class="tq-note tq-turn">↻ Turn the phone sideways for a bigger game.</p>
            </div></div>`;
        container.querySelector('#tq-back').addEventListener('click', leave);
        container.querySelector('#tq-log')?.addEventListener('click', showStoryLog);
        container.querySelectorAll('.tq-level:not([disabled])').forEach(b =>
            b.addEventListener('click', () => showIntro(Number(b.dataset.level))));
        // Start at the newest open world.
        const newest = container.querySelector(`[data-world="${openWorlds.at(-1)}"]`);
        if (openWorlds.length > 1) newest?.scrollIntoView?.({ block: 'start' });
    }

    // ---------- Story so far: every Quest Log sentence he has unlocked, in quest order ----------

    function storySoFar() {
        return LEVELS.filter(l => STORY[l.id] && state.levels[l.id]?.stars);
    }

    function showStoryLog() {
        stopLevel();
        container.innerHTML = `
            <div class="tq-root"><div class="tq-map" style="margin-top: 0">
                <div class="tq-top"><button class="tq-btn alt" id="tq-map">← Map</button></div>
                <h1>📜 Story so far</h1>
                <ul class="tq-log">${storySoFar().map(l => `
                    <li><button class="tq-say" data-id="${l.id}" aria-label="Read it to me">🔊</button>
                        <p><small>${l.boss ? `Boss · ${l.name}` : `World ${l.worldIndex + 1} · ${l.name}`}</small>${STORY[l.id].emoji} ${STORY[l.id].text}</p></li>`).join('')}
                </ul>
            </div></div>`;
        container.querySelector('#tq-map').addEventListener('click', showMap);
        container.querySelectorAll('.tq-say').forEach(b => b.addEventListener('click', () => say(STORY[b.dataset.id].text)));
    }

    // ---------- Level intro: meet the new words (teaching happens outside the test) ----------

    // Level card: the boss-door goal and which words in this run count towards it.
    function goalPanel(level) {
        if (level.boss) return '';
        const goal = doorGoal(state, level.worldIndex, now());
        if (!goal) return '';
        const words = level.items.filter(i => goal.ids.has(i.id));
        if (!words.length) return '';
        return `<div class="tq-goal">
            <p>🎯 <b>${goal.boss}'s door</b> needs ${goal.need} ${TIER_EMOJI[goal.tier]} ${TIERS[goal.tier]} blocks: <b>${goal.have}/${goal.need}</b>. These words count:</p>
            <div class="tq-wall">${words.map(i => blockHTML(i, null, true)).join('')}</div>
        </div>`;
    }

    function showIntro(levelIndex) {
        stopLevel();
        const level = LEVELS[levelIndex];
        container.innerHTML = `
            <div class="tq-root"><div class="tq-stage"><div class="tq-overlay">
                <h2>${level.boss ? `👾 Boss: ${level.name}` : `World ${level.worldIndex + 1} · ${level.name}`}</h2>
                <p>${level.boss ? `${level.name} drops ${level.world.boss.drops || 'scrap balls'}. Pick the right word to zap each one back! Be quick: the fuse is burning.${level.world.boss.phases > 1 ? ` ${level.name} changes colour and gets faster as it loses power.` : ''}` : 'Words on this run. Tap one to hear it.'}</p>
                <div class="tq-row">${level.items.map(i => `<button class="tq-word" data-word="${i.word}">${i.word}</button>`).join('')}</div>
                ${goalPanel(level)}
                <div class="tq-row"><button class="tq-btn alt" id="tq-map">Map</button><button class="tq-btn" id="tq-go">Go! ▶</button></div>
            </div></div></div>`;
        container.querySelectorAll('.tq-word').forEach(b => b.addEventListener('click', () => sayWord(b.dataset.word)));
        container.querySelector('#tq-map').addEventListener('click', showMap);
        container.querySelector('#tq-go').addEventListener('click', () => startLevel(levelIndex));
    }

    // ---------- Training Bay: calm practice of the words that beat him, no hearts ----------

    function showTraining(levelIndex, missed) {
        stopLevel();
        let k = 0;
        container.innerHTML = `<div class="tq-root"><div class="tq-stage"><div class="tq-overlay" id="tq-bay"></div></div></div>`;
        const bay = container.querySelector('#tq-bay');
        const step = () => {
            if (k >= missed.length) {
                bay.innerHTML = `<h2>🛠️ Training done!</h2><p>Torch is fixed up. Ready?</p>
                    <div class="tq-row"><button class="tq-btn alt" id="tq-map">Map</button><button class="tq-btn" id="tq-go">Back to the level ▶</button></div>`;
                bay.querySelector('#tq-map').addEventListener('click', showMap);
                bay.querySelector('#tq-go').addEventListener('click', () => startLevel(levelIndex));
                return;
            }
            const word = missed[k];
            // 1. Look and listen.
            bay.innerHTML = `<h2>🛠️ Training Bay</h2><div class="tq-learn">${word}</div>
                <div class="tq-row"><button class="tq-btn alt" id="tq-hear">🔊 Hear it</button><button class="tq-btn" id="tq-ready">I've got it ▶</button></div>`;
            sayWord(word);
            bay.querySelector('#tq-hear').addEventListener('click', () => sayWord(word));
            bay.querySelector('#tq-ready').addEventListener('click', () => {
                // 2. Find it, with help: a wrong tap says its own word and the right one glows.
                const plates = [...unlikeWords(word, 2, rng)];
                const at = Math.floor(rng() * 3);
                plates.splice(at, 0, word);
                bay.innerHTML = `<h2>Find “${word}”</h2><button class="tq-speak" aria-label="Say the word again">🔊</button>
                    <div class="tq-plates">${plates.map((w, i) => `<button class="tq-plate" data-i="${i}">${w}</button>`).join('')}</div>`;
                bay.querySelector('.tq-speak').addEventListener('click', () => sayWord(word));
                sayWord(word);
                bay.querySelectorAll('.tq-plate').forEach(b => b.addEventListener('click', () => {
                    const i = Number(b.dataset.i);
                    if (i !== at) {
                        sfx.boing(); sayWord(plates[i]); b.disabled = true; b.style.opacity = '.4';
                        bay.querySelectorAll('.tq-plate')[at].classList.add('hint');
                        return;
                    }
                    b.classList.add('right'); sfx.lock(); sayWord(word);
                    k++;
                    later(step, opts.feedbackMs ?? 900);
                }));
            });
        };
        step();
    }

    // ---------- Level ----------

    function startLevel(levelIndex) {
        stopLevel();
        const level = LEVELS[levelIndex];
        const run = createRun({ levelIndex, state, rng, now });
        const guard = createTapGuard();
        const course = buildCourse(opts.seed ?? Math.floor(rng() * 1e9), run.total, run.checkpoint ? CHECKPOINT_AFTER : -1, level.world.obstacles);
        const bossMs = opts.bossMs ?? (level.boss ? level.world.boss.seconds * 1000 : 0);

        container.innerHTML = `
            <div class="tq-root"><div class="tq-stage">
                <canvas class="tq-canvas" width="${VIEW.w}" height="${VIEW.h}" aria-label="Torch runs through ${level.world.name}. Tap to jump."></canvas>
                <div class="tq-hud">
                    <button class="tq-x" aria-label="Back to the map">✕</button>
                    <div class="tq-hearts" role="img"></div>
                    <div class="tq-turbo" role="img"></div>
                    <div class="tq-pips" aria-hidden="true"></div>
                    ${level.boss ? '<div class="tq-bosshp" role="img"></div>' : ''}
                    <div class="tq-bolts">🔩 0</div>
                </div>
                <div class="tq-fuse" hidden><span></span></div>
                <div class="tq-gate" hidden><div class="tq-goalbadge" hidden aria-label="This word counts for ${WORLDS[level.worldIndex].boss.name}'s door">🎯 ${WORLDS[level.worldIndex].boss.name}'s door</div><div class="tq-prompt"></div><div class="tq-plates"></div><div class="tq-pickrow"></div><div class="tq-msg" aria-live="polite"></div></div>
                <div class="tq-overlay" hidden></div>
            </div></div>`;
        const $ = sel => container.querySelector(sel);
        const stage = $('.tq-stage'), gateEl = $('.tq-gate'), overlay = $('.tq-overlay');
        let locked = true, answered = true, lockedTaps = 0, unlockAt = 0;
        let readHintSaid = false; // the Silver instruction is said once per level
        let gateGoal = null;

        function hud() {
            $('.tq-hearts').innerHTML = Array.from({ length: MAX_HEARTS }, (_, i) => `<span class="${i < run.hearts ? '' : 'lost'}">❤️</span>`).join('');
            $('.tq-hearts').setAttribute('aria-label', `${run.hearts} hearts`);
            $('.tq-pips').innerHTML = Array.from({ length: run.total }, (_, i) =>
                `<span class="tq-pip ${run.results[i] === true ? 'ok' : run.results[i] === false ? 'no' : i === run.gateIndex ? 'now' : ''}"></span>${run.checkpoint && i === CHECKPOINT_AFTER - 1 ? '<span class="tq-pipflag">🚩</span>' : ''}`).join('') + '<span class="tq-pipflag">🏁</span>';
            $('.tq-bolts').textContent = `🔩 ${game ? game.bolts : 0}`;
            // Turbo meter: one cell per right answer in a row; full = car mode.
            // Cells 1–3 fill to Turbo; cells 4–5 count on to the next ramp (5, 10, 15 in a row).
            const s = run.streak;
            const toRamp = s < TURBO_STREAK ? 0 : s < RAMP_STREAK ? s - TURBO_STREAK : (s % RAMP_STREAK === 0 ? 2 : Math.max(0, (s % RAMP_STREAK) - TURBO_STREAK));
            const cells = Array.from({ length: RAMP_STREAK }, (_, i) => i < TURBO_STREAK
                ? `<i class="${i < Math.min(s, TURBO_STREAK) ? 'on' : ''}"></i>`
                : `<i class="ramp ${i - TURBO_STREAK < toRamp ? 'on' : ''}"></i>`).join('');
            $('.tq-turbo').className = `tq-turbo ${run.turbo ? 'go' : ''}`;
            $('.tq-turbo').innerHTML = `⚡${cells}🚀<b>TURBO</b>`;
            $('.tq-turbo').setAttribute('aria-label', run.turbo ? `Turbo on, ${RAMP_STREAK - TURBO_STREAK - toRamp} more for a ramp` : `Turbo ${Math.min(s, TURBO_STREAK)} of ${TURBO_STREAK}`);
            if (level.boss && game) {
                $('.tq-bosshp').innerHTML = `👾 ${Array.from({ length: run.total }, (_, i) => `<i class="${i < game.bossHp ? '' : 'gone'}"></i>`).join('')}`;
                $('.tq-bosshp').setAttribute('aria-label', `${level.name}: ${game.bossHp} hits left`);
            }
        }

        game = createGame({
            course,
            canvas: $('.tq-canvas'),
            autoJump: !!opts.autoJump,
            theme: level.world.theme,
            flips: !reducedMotion(),
            boss: level.boss ? { hp: run.total, look: level.world.boss.look, phases: level.world.boss.phases } : null,
            hooks: {
                onJump: () => sfx.jump(),
                onBolt: () => { sfx.coin(); hud(); },
                onBump: () => { sfx.boing(); hud(); },
                onLaunch: () => { sfx.whoosh(); sfx.powerUp(); },
                onLand: () => { sfx.slam(); sfx.fanfare(); },
                onSpring: () => { sfx.jump(); sfx.whoosh(); },
                onStomp: () => { sfx.zap(); sfx.coin(); hud(); },
                onGate: showGate,
                onFinish: showFinish
            }
        });

        function showGate() {
            const gate = run.currentGate();
            locked = true; answered = false; lockedTaps = 0;
            gateEl.hidden = false;
            // 🎯 when this word counts for the boss door. It sits by the prompt, never on a plate.
            const goal = level.boss ? null : doorGoal(state, level.worldIndex, now());
            $('.tq-goalbadge').hidden = !(goal && goal.ids.has(gate.item.id));
            $('.tq-msg').textContent = '';
            const reading = gate.mode === 'read';
            let picked = -1;
            $('.tq-pickrow').innerHTML = '';
            // Silver: the plates are 🔊 buttons; their words show only after he answers.
            $('.tq-plates').innerHTML = gate.plates.map((w, i) => reading
                ? `<button class="tq-plate listen locked" data-i="${i}" aria-label="Listen to word ${i + 1}">🔊</button>`
                : `<button class="tq-plate locked" data-i="${i}">${w}</button>`).join('');
            $('.tq-plates').classList.toggle('four', gate.plates.length > 3);
            // One font size for the whole gate, set by its longest word, so every word fits.
            const longest = Math.max(...gate.plates.map(w => w.length));
            const across = gate.plates.length > 3 ? 29 : 31;
            $('.tq-plates').style.setProperty('--fs', `${Math.min(7, across / longest).toFixed(2)}cqw`);
            $('.tq-plates').style.setProperty('--fs-tall', `${Math.min(10, 120 / longest).toFixed(2)}cqw`);
            const listen = i => {
                // Tap: hear this plate's word and pick it. Tap it again, or ✅, to answer.
                if (locked) { lockedTaps++; return; }
                if (i === picked) return choose(i);
                picked = i;
                sayWord(gate.plates[i]);
                $('.tq-plates').querySelectorAll('.tq-plate').forEach((b, k) => b.classList.toggle('picked', k === i));
                if (!$('.tq-pick')) {
                    $('.tq-pickrow').innerHTML = '<button class="tq-pick">✅ That one!</button>';
                    $('.tq-pick').addEventListener('click', () => choose(picked));
                }
            };
            $('.tq-plates').querySelectorAll('.tq-plate').forEach(b => b.addEventListener('click', () => (reading ? listen : choose)(Number(b.dataset.i))));
            const unlock = () => {
                locked = false;
                unlockAt = now();
                $('.tq-plates').querySelectorAll('.tq-plate').forEach(b => b.classList.remove('locked'));
                startFuse();
            };
            if (reading) {
                // Read it, then find what it says (Silver): the word stays on screen and is never
                // said. He reads it, then listens to the 🔊 plates for the one that says it.
                $('.tq-prompt').innerHTML = `<div class="tq-flash tq-read">${gate.word}</div>`;
                $('.tq-pickrow').innerHTML = '<p class="tq-read-hint">Read it! Then tap 🔊 to find it.</p>';
                if (!readHintSaid) { readHintSaid = true; say('Read the word. Then find the one that says it.'); }
                later(unlock, Math.max(lockMs, opts.readLockMs ?? 1200));
            } else if (gate.mode === 'sentence') {
                // Read it cold: no voice. He reads the sentence and finds the word that fits.
                const [a, b] = gate.clue.split('___');
                $('.tq-prompt').innerHTML = `<div class="tq-sentence"><span>${gate.item.emoji || ''}</span><span>${a}<span class="gap" aria-label="gap"></span>${b}</span></div>`;
                later(unlock, Math.max(lockMs, opts.sentenceLockMs ?? 1500));
            } else {
                $('.tq-prompt').innerHTML = '<button class="tq-speak" aria-label="Say the word again">🔊</button>';
                $('.tq-speak').addEventListener('click', () => sayWord(gate.word));
                sayWord(gate.word);
                later(unlock, lockMs);
            }
        }

        // Progress towards the boss-door goal after a right answer on a goal word.
        // big: the block just reached the goal metal (a real moment).
        function goalMessage(gate, res) {
            if (level.boss || !gateGoal || !gateGoal.ids.has(gate.item.id)) return null;
            const it = itemState(state, gate.item.id);
            const goalTier = TIERS[gateGoal.tier];
            if (res.promoted && res.tier >= gateGoal.tier) {
                const now2 = doorGoal(state, level.worldIndex, now());
                const have = now2 ? now2.have : gateGoal.need;
                return { big: true, text: `🎯 ${res.word} is ${goalTier}! ${Math.min(have, gateGoal.need)}/${gateGoal.need} for ${gateGoal.boss}'s door` };
            }
            if (res.promoted) return { text: `🎯 ${res.word} is ${TIERS[res.tier]}! Next stop: ${goalTier}` };
            if (inForge(state, gate.item.id, now())) return { text: `🎯 ${res.word} goes up tomorrow (it's in the forge)` };
            return { text: `🎯 ${res.word}: ${it.ticks} of ${TICKS_TO_PROMOTE} to ${TIERS[it.tier + 1]}` };
        }

        // Boss gates only: a fuse that burns down once the plates unlock. Gentle, but real.
        let fuseTimer = null;
        // Later boss phases (Scorch) burn the fuse a little faster: 9 s, then about 8.5 s and 7.9 s.
        // A Silver (read) gate gets half as long again: he has to listen to the plates.
        const fuseMs = () => Math.round(bossMs * (1 - 0.06 * ((game?.bossPhase || 1) - 1)) * (run.currentGate()?.mode === 'read' ? 1.5 : 1));
        function startFuse() {
            if (!bossMs) return;
            const ms = fuseMs();
            const fuse = $('.tq-fuse');
            fuse.hidden = false;
            const bar = fuse.querySelector('span');
            bar.style.transition = 'none';
            bar.style.transform = 'scaleX(1)';
            void bar.offsetWidth;
            bar.style.transition = `transform ${ms}ms linear`;
            bar.style.transform = 'scaleX(0)';
            const myGate = run.gateIndex;
            fuseTimer = myGate;
            later(() => { if (fuseTimer === myGate && !answered) choose(-1); }, ms);
        }

        function choose(index) {
            if (answered) return;
            if (locked) { lockedTaps++; return; } // taps while the word is being said are dropped
            answered = true;
            $('.tq-pickrow').innerHTML = '';
            // Silver: now he has answered, the 🔊 plates show their words.
            if (run.currentGate().mode === 'read') $('.tq-plates').querySelectorAll('.tq-plate').forEach((b, i) => { b.textContent = run.currentGate().plates[i]; b.classList.remove('listen', 'picked'); });
            fuseTimer = null;
            $('.tq-fuse').hidden = true;
            const overheat = guard.check(lockedTaps, now() - unlockAt);
            gateGoal = level.boss ? null : doorGoal(state, level.worldIndex, now()); // before this answer counts
            const answeredGate = run.currentGate();
            const res = run.answer(index);
            saveState(state);
            const plates = [...$('.tq-plates').querySelectorAll('.tq-plate')];
            if (res.correct) {
                plates[index].classList.add('right');
                sfx.lock();
                const phaseBefore = game.bossPhase;
                if (level.boss) { game.hitBoss(); sfx.zap(); }
                const newPhase = level.boss && game.bossHp > 0 && game.bossPhase > phaseBefore ? game.bossPhase : 0;
                if (newPhase) sfx.roar();
                const goalMsg = goalMessage(answeredGate, res);
                $('.tq-msg').textContent = newPhase ? `🔥 ${level.name} changes colour! Phase ${newPhase}: faster!` : goalMsg?.big ? goalMsg.text : res.ramp && run.turbo ? '🚀 5 in a row! RAMP!' : res.turboOn ? '⚡ TURBO! Torch transforms!' : res.healed ? '❤️ Heart repaired!' : goalMsg ? goalMsg.text : res.promoted ? `New block: ${res.word} is ${TIERS[res.tier]}!` : '';
                if (goalMsg?.big) sfx.fanfare();
                else if (res.healed || res.promoted || res.turboOn) sfx.powerUp();
                if (res.turboOn) { game.setTurbo(true); sfx.roar(); }
                // All three hearts at the last gate: Torch transforms into a jet for the flag.
                if (res.done && run.hearts === MAX_HEARTS) {
                    game.setPlane();
                    sfx.roar(); sfx.whoosh();
                    $('.tq-msg').textContent = '✈️ All 3 hearts! Torch transforms into a JET!';
                }
                if (res.ramp && run.turbo) { game.addRamp(); sfx.roar(); }
            } else {
                if (res.turboOff) game.setTurbo(false); // a miss ends Turbo
                plates[index]?.classList.add('wrong');
                plates[res.correctIndex].classList.add('reveal');
                sfx.thud();
                // Show where the two words differ, so a miss teaches him to look past the first letter.
                // (The right word is also said aloud.)
                if (index < 0) $('.tq-msg').textContent = `Too slow! It was “${res.word}”.`;
                else $('.tq-msg').innerHTML = `<span class="tq-sr">This one is “${res.word}”.</span>${compareHTML(plates[index].textContent, res.word)}`;
                sayWord(res.word);
            }
            hud();
            const next = () => {
                if (res.down) return showDown();
                gateEl.hidden = true;
                game.openGate();
                hud();
            };
            later(() => {
                if (!overheat) return next();
                // Hammering: Torch overheats. It costs time, not a heart.
                $('.tq-plates').innerHTML = '';
                $('.tq-prompt').innerHTML = '<div class="tq-flash">♨️</div>';
                $('.tq-msg').textContent = 'Too fast! Slow down and look.';
                say('Slow down. Look.');
                later(next, opts.overheatMs ?? 2500);
            }, res.correct ? Math.min(feedbackMs, 700) : feedbackMs + (index >= 0 ? Math.min(feedbackMs, 800) : 0));
        }

        function showDown() {
            gateEl.hidden = true;
            $('.tq-fuse').hidden = true;
            sfx.powerDown();
            const canContinue = run.canContinue();
            // A second power-down on the same level opens the Training Bay (design §7).
            const fails = (state.levels[level.id]?.fails || 0) + 1;
            const train = !canContinue && fails >= 2 && run.missed.length > 0;
            overlay.hidden = false;
            overlay.innerHTML = `
                <h2>Torch powered down!</h2>
                <p>These words tripped him up. Tap to hear them.</p>
                <div class="tq-row">${run.missed.map(w => `<button class="tq-word" data-word="${w}">${w}</button>`).join('')}</div>
                <div class="tq-row">
                    <button class="tq-btn alt" id="tq-map">Map</button>
                    ${canContinue ? '<button class="tq-btn" id="tq-flag">🚩 Back to the flag</button>'
                        : train ? '<button class="tq-btn alt" id="tq-again">↻ Start again</button><button class="tq-btn" id="tq-train">🛠️ Training Bay</button>'
                        : '<button class="tq-btn" id="tq-again">↻ Start again</button>'}
                </div>`;
            const failed = () => { failLevel(state, level.id); saveState(state); };
            overlay.querySelectorAll('.tq-word').forEach(b => b.addEventListener('click', () => sayWord(b.dataset.word)));
            overlay.querySelector('#tq-map').addEventListener('click', () => { failed(); showMap(); });
            overlay.querySelector('#tq-again')?.addEventListener('click', () => { failed(); startLevel(levelIndex); });
            overlay.querySelector('#tq-train')?.addEventListener('click', () => { failed(); showTraining(levelIndex, run.missed.slice(0, 3)); });
            overlay.querySelector('#tq-flag')?.addEventListener('click', () => {
                run.continueFromCheckpoint();
                game.setTurbo(false);
                overlay.hidden = true;
                game.toCheckpoint(CHECKPOINT_AFTER);
                hud();
            });
        }

        function showFinish() {
            game.stop();
            finishLevel(state, level.id, run.stars, game.bolts);
            saveState(state);
            sfx.fanfare();
            // Flag → the Forge (any block that went up) → Quest Log sentence → mystery crate → results.
            const promoted = run.promoted.filter((p, i, all) => all.findIndex(q => q.word === p.word) === i);
            showForge(promoted, () => showStory(() => showCrate(showResults)));
        }

        // Quest Log (design §13h, check: docs/bot-battle-design.md §7): one sentence of the story to
        // read before the crate. Each word can be tapped to hear it; "Read it to me" only appears
        // after a pause. "I read it!" only counts once there has been time to read, then a spoken
        // question with three pictures checks he understood. Right first time, without "Read it to
        // me": the mystery crate. Otherwise he keeps trying, and gets a few bolts instead.
        function showStory(done) {
            const story = STORY[level.id];
            if (!story) return done();
            const perWord = opts.readMsPerWord ?? 350;
            const words = storyWords(story.text);
            const shownAt = Date.now();
            let heard = false;
            overlay.hidden = false;
            overlay.innerHTML = `
                <h2>📜 Quest Log</h2>
                <div class="tq-row tq-story" role="group" aria-label="Read the sentence"><span class="tq-story-emoji" aria-hidden="true">${story.emoji}</span>${words.map(w =>
                    `<button class="tq-word" data-word="${bare(w)}">${w.replace(/"/g, '&quot;')}</button>`).join('')}</div>
                <p class="tq-story-help">Can you read it? Tap a word for help.</p>
                <div class="tq-row tq-story-btns">
                    <button class="tq-btn alt" id="tq-readme" hidden>🔊 Read it to me</button>
                    <button class="tq-btn" id="tq-read">I read it! ⭐</button>
                </div>`;
            overlay.querySelectorAll('.tq-word').forEach(b => b.addEventListener('click', () => sayWord(b.dataset.word)));
            const readMe = overlay.querySelector('#tq-readme');
            later(() => { readMe.hidden = false; }, opts.storyHintMs ?? 5000);
            readMe.addEventListener('click', () => { heard = true; say(story.text); });
            const readBtn = overlay.querySelector('#tq-read');
            readBtn.addEventListener('click', () => {
                if (Date.now() - shownAt < words.length * perWord) {
                    overlay.querySelector('.tq-story-help').textContent = 'Read it first! One word at a time.';
                    say('Read it first!');
                    return;
                }
                sfx.powerUp();
                if (!story.check) { say(story.text); return done(); }
                showCheck();
            });

            function showCheck() {
                const { ask, options } = story.check;
                let tries = 0;
                const order = options.map((_, i) => i).sort(() => rng() - 0.5);
                overlay.querySelector('.tq-story-emoji').hidden = true;
                overlay.classList.add('tq-checking');
                overlay.querySelector('.tq-story-help').innerHTML = `<button class="tq-btn alt tq-ask" aria-label="Hear the question">🔊</button> ${ask}`;
                overlay.querySelector('.tq-story-btns').innerHTML = order.map(i =>
                    `<button class="tq-check-opt" data-opt="${i}"${i === 0 ? ' data-ok="1"' : ''} aria-label="Answer ${order.indexOf(i) + 1}">${checkPicture(options[i])}</button>`).join('');
                overlay.querySelector('.tq-ask').addEventListener('click', () => say(ask));
                say(ask);
                overlay.querySelectorAll('.tq-check-opt').forEach(b => b.addEventListener('click', () => {
                    if (b.disabled) return;
                    tries++;
                    if (b.dataset.ok !== '1') {
                        sfx.boing();
                        b.disabled = true;
                        b.style.opacity = '.35';
                        overlay.querySelector('.tq-story-help').innerHTML = `<button class="tq-btn alt tq-ask" aria-label="Hear the question">🔊</button> Read it again. ${ask}`;
                        overlay.querySelector('.tq-ask').addEventListener('click', () => say(ask));
                        say(`Read it again. ${ask}`);
                        return;
                    }
                    sfx.lock();
                    b.classList.add('right');
                    overlay.querySelectorAll('.tq-check-opt').forEach(o => { o.disabled = true; });
                    say(story.text);
                    if (tries === 1 && !heard) return later(() => { overlay.classList.remove('tq-checking'); done(); }, opts.feedbackMs ?? 1200);
                    // Found it with help: a few bolts, no crate.
                    state.bolts = (state.bolts || 0) + CHECK_BOLTS;
                    saveState(state);
                    overlay.querySelector('.tq-story-help').textContent = `+${CHECK_BOLTS} bolts. Read it yourself first time for a mystery crate!`;
                    overlay.querySelector('.tq-story-btns').insertAdjacentHTML('beforeend', '<button class="tq-btn" id="tq-continue">Next ▶</button>');
                    overlay.querySelector('#tq-continue').addEventListener('click', () => { overlay.classList.remove('tq-checking'); showResults(); }, { once: true });
                }));
            }
        }

        // The Forge: he hammers each new block into its metal (design §13b).
        function showForge(list, done) {
            if (!list.length) return done();
            overlay.hidden = false;
            let k = 0;
            const next = () => {
                if (k >= list.length) return done();
                const { word, tier } = list[k++];
                let hits = 0;
                overlay.innerHTML = `
                    <h2>🔥 The Forge</h2>
                    <div class="tq-anvil"><div class="tq-block t${tier - 1}">${word}</div><div class="base"></div></div>
                    <div class="tq-hits" aria-hidden="true">🔨🔨🔨</div>
                    <div class="tq-row"><button class="tq-btn" id="tq-hammer">🔨 Hammer!</button></div>`;
                const block = overlay.querySelector('.tq-block');
                const anvil = overlay.querySelector('.tq-anvil');
                const hammer = () => {
                    if (hits >= 3) return;
                    hits++;
                    tier >= 3 ? sfx.slam() : sfx.clink();
                    block.classList.add('hit');
                    later(() => block.classList.remove('hit'), 100);
                    sparks(anvil, tier >= 3 ? 16 : 8);
                    overlay.querySelector('.tq-hits').textContent = '🔨'.repeat(3 - hits) + '✨'.repeat(hits);
                    if (hits < 3) return;
                    // Done: the block takes its new metal and the word is said once more.
                    block.className = `tq-block t${tier}`;
                    tier >= 3 ? sfx.fanfare() : sfx.powerUp();
                    if (tier >= 2) sparks(anvil, 24);
                    say(`${word}! ${TIERS[tier]}!`);
                    overlay.querySelector('h2').textContent = `${word} is ${TIERS[tier]}!`;
                    overlay.querySelector('.tq-row').innerHTML = '<button class="tq-btn" id="tq-forged">Next ▶</button>';
                    overlay.querySelector('#tq-forged').addEventListener('click', next);
                };
                overlay.querySelector('#tq-hammer').addEventListener('click', hammer);
                block.addEventListener('click', hammer);
            };
            next();
        }

        function sparks(host, n) {
            for (let i = 0; i < n; i++) {
                const sp = document.createElement('span');
                sp.className = 'tq-spark';
                const a = (Math.PI * 2 * i) / n + rng() * 0.5;
                sp.style.setProperty('--dx', `${Math.cos(a) * (10 + rng() * 14)}cqw`);
                sp.style.setProperty('--dy', `${Math.sin(a) * (6 + rng() * 10) - 4}cqw`);
                if (i % 3 === 0) sp.style.background = '#ff7a1a';
                host.appendChild(sp);
                later(() => sp.remove(), 700);
            }
        }

        // Mystery crate at every flag: bolts, a big bolt pile, or a sticker (design §13b).
        function showCrate(done) {
            overlay.hidden = false;
            overlay.innerHTML = `
                <h2>Mystery crate!</h2>
                <button class="tq-crate" id="tq-crate" aria-label="Open the mystery crate">?</button>
                <p>Tap to open</p>`;
            overlay.querySelector('#tq-crate').addEventListener('click', () => {
                const prize = rollCrate({ stars: run.stars, boss: level.boss, rng });
                let show, text;
                if (prize.kind === 'sticker') {
                    const sticker = unlockSticker();
                    if (sticker) { show = sticker; text = 'A new sticker!'; }
                    else { prize.amount = STICKER_FALLBACK_BOLTS; show = '🔩'; text = `+${prize.amount} bolts!`; }
                } else {
                    show = prize.big ? '🔩🔩🔩' : '🔩';
                    text = `+${prize.amount} bolts!`;
                }
                if (prize.amount) { state.bolts = (state.bolts || 0) + prize.amount; saveState(state); }
                prize.big || prize.kind === 'sticker' ? sfx.fanfare() : sfx.coin();
                overlay.innerHTML = `
                    <h2>${text}</h2>
                    <div class="tq-prize">${show}</div>
                    <div class="tq-row"><button class="tq-btn" id="tq-continue">Continue ▶</button></div>`;
                overlay.querySelector('#tq-continue').addEventListener('click', done);
            }, { once: true });
        }

        function showResults() {
            const forge = [...new Set(level.items.filter(i => inForge(state, i.id, now())).map(i => i.word))];
            const nextOpen = levelIndex + 1 < LEVELS.length && isLevelUnlocked(levelIndex + 1, state);
            overlay.hidden = false;
            const door = !nextOpen && levelIndex + 1 < LEVELS.length && LEVELS[levelIndex + 1].boss ? bossDoor(state, level.worldIndex) : null;
            overlay.innerHTML = `
                <h2>${level.boss ? `${level.name} flew off, covered in oil!` : 'You made it!'}</h2>
                ${level.boss && levelIndex + 1 < LEVELS.length ? `<p>🗺️ World ${level.worldIndex + 2} · ${LEVELS[levelIndex + 1].world.name} is open!</p>` : ''}
                ${level.boss && levelIndex + 1 >= LEVELS.length ? `<p>🏆 ${level.name} is beaten. You finished Torch Quest!</p>` : ''}
                ${door ? doorHTML(door, level.worldIndex) : ''}
                <div class="tq-stars" aria-label="${run.stars} stars">${starText(run.stars)}</div>
                <p>🔩 ${game.bolts} bolts${run.usedCheckpoint ? ' · No flag restart next time for more stars!' : run.stars < 3 ? ' · Keep all 3 hearts for 3 stars!' : ''}</p>
                ${forge.length ? `<p>In the forge until tomorrow: ${forge.join(', ')}</p>` : ''}
                <div class="tq-row">
                    <button class="tq-btn alt" id="tq-map">Map</button>
                    <button class="tq-btn alt" id="tq-again">↻ Again</button>
                    ${nextOpen ? '<button class="tq-btn" id="tq-next">Next level ▶</button>' : ''}
                </div>`;
            overlay.querySelector('#tq-map').addEventListener('click', showMap);
            overlay.querySelector('#tq-again').addEventListener('click', () => showIntro(levelIndex));
            overlay.querySelector('#tq-next')?.addEventListener('click', () => showIntro(levelIndex + 1));
        }

        $('.tq-x').addEventListener('click', showMap);
        stage.addEventListener('pointerdown', e => { if (!e.target.closest('button')) game?.jump(); });
        keyHandler = e => {
            if (e.key === ' ' || e.key === 'ArrowUp') { if (game?.mode === 'run') { e.preventDefault(); game.jump(); } }
            else if (/^[1-3]$/.test(e.key) && !gateEl.hidden) choose(Number(e.key) - 1);
        };
        hud();
        game.render();
        if (opts.autoStart !== false) game.start();
        return { game, run };
    }

    showMap();
    return { startLevel, showMap, state };
}
