// Shared engine for the "read it, then write it" games (Dragon Hatch, Bifrost Bridge, Bot Lab).
// It is Goat Boat's loop made general: rounds take turns between
//   READ  – a word is shown (never spoken) with its sound marked; tap the picture that goes with it.
//   WRITE – a picture is shown and spoken; the sound's letters are already in place; tap the other
//           letters in order.
// Each game supplies the sounds it practises, a starter set and a scene (the journey and finales).
// Goat Boat itself is left as it is (games/year1/goat-boat.js): it is a favourite.
import { label, findItem } from '../../phonics/curriculum.js';
import { buildPool, targetSequence, shuffle, recordResult } from '../../phonics/practice.js';
import { createShell, sayItem, say, sfx, wiggle, burstAt, glow, animate } from '../../phonics/engine.js';

export const ROUNDS = 4;
const LETTERS = 'bcdfghklmnprstw';
// Longer words stay READ rounds: tapping 5+ letters in order is too much for one 10–15 s loop.
export const MAX_LETTERS_TO_WRITE = 4;

// Which letters of `word` make its sound, as letter indexes.
//   split digraphs (a-e): the vowel and the e, with one consonant between (c[a]k[e], athl[e]t[e]);
//   soft c: the first c before e, i or y (pen[c]il, [c]ircle);  y-baby: the last y (bab[y]);
//   anything else: the first place the letters appear (dol[ph]in, monk[ey]).
export function soundIndexes(word, soundId) {
    const w = word.toLowerCase();
    const sound = findItem(soundId);
    const grapheme = sound ? sound.grapheme : soundId;
    if (sound?.split || /^[aeiou]-e$/.test(grapheme)) {
        const v = grapheme[0];
        for (let i = w.length - 3; i >= 0; i--) {
            if (w[i] === v && w[i + 2] === 'e' && !'aeiou'.includes(w[i + 1])) return [i, i + 2];
        }
        return [];
    }
    if (soundId === 'c') {
        const i = [...w].findIndex((ch, k) => ch === 'c' && 'eiy'.includes(w[k + 1] || ''));
        return i < 0 ? [] : [i];
    }
    if (grapheme === 'y') {
        const i = w.lastIndexOf('y');
        return i < 0 ? [] : [i];
    }
    const i = w.indexOf(grapheme);
    return i < 0 ? [] : Array.from({ length: grapheme.length }, (_, k) => i + k);
}

// The word as write-round slots: [{ text, sound }]. A run of sound letters next to each other
// is one slot (dol·ph·in); a split digraph's two letters are two slots (k·i·t·e).
export function wordSlots(word, soundId) {
    const marks = new Set(soundIndexes(word, soundId));
    const slots = [];
    [...word].forEach((ch, i) => {
        const prev = slots[slots.length - 1];
        if (marks.has(i) && prev?.sound && marks.has(i - 1)) prev.text += ch;
        else slots.push({ text: ch, sound: marks.has(i) });
    });
    return slots;
}

export function lettersToWrite(word, soundId) {
    return wordSlots(word, soundId).filter(s => !s.sound).length;
}

// cfg: {
//   key, title, theme            shell theme class and title
//   sounds: [gpc ids]            words with one of these sounds are accepted from the selection
//   defaults: [item ids]         starter set
//   readPrompt, writePrompt      prompt text for each kind of round
//   scene(el, shell)             draws the journey into `el`; returns { advance(step), finale(announce) }
//                                finale picks one of its random endings, calls announce(title) as it
//                                starts, plays it and resolves to { emoji, title } for the reward card
//   again                        function to start a new game
// }
export function createReadWriteGame(container, words, onBack, cfg) {
    const accepts = i => i.kind === 'word' && !i.mine && cfg.sounds.includes(i.sound);
    const { items: pool, usingDefaults } = buildPool({ words, accepts, defaults: cfg.defaults, minDistinct: 3 });
    const targets = targetSequence(pool, ROUNDS);
    const spares = cfg.defaults.map(id => findItem(id)).filter(Boolean);
    let step = 0, misses = 0, firstTries = 0, busy = true, current = null, mode = 'read';

    const shell = createShell(container, {
        theme: cfg.theme, title: cfg.title, goal: ROUNDS, onBack,
        practising: pool, usingDefaults,
        onSpeak: () => current && speakPrompt()
    });

    shell.stage.innerHTML = `
        <style>
            .rw { display: flex; flex-direction: column; align-items: center; gap: 1rem; height: 100%; }
            .rw-scene { position: relative; width: 100%; max-width: 760px; height: clamp(110px, 20vh, 160px); border-radius: 24px; overflow: hidden; box-shadow: inset 0 6px 18px rgba(0,0,0,0.35); }
            .rw-card { width: 100%; max-width: 760px; box-sizing: border-box; padding: 1rem; border-radius: 24px; background: rgba(255,255,255,0.93); color: #2F3542;
                box-shadow: 0 8px 0 rgba(0,0,0,0.2); display: flex; flex-direction: column; align-items: center; gap: 1rem; }
            .rw-sign { font-size: clamp(2.6rem, 12vw, 4.6rem); font-weight: 900; letter-spacing: 0.04em; padding: 0.1rem 1.2rem; border-radius: 20px; background: #fff8dc; border: 5px solid var(--rw-accent, #6c5ce7); }
            .rw-snd { color: var(--rw-accent, #6c5ce7); text-decoration: underline; text-decoration-thickness: 0.08em; text-underline-offset: 0.12em; }
            .rw-sign.done, .rw-slots.done { box-shadow: 0 0 0 6px #FFE66D, 0 0 30px #FFE66D; }
            .rw-row { display: flex; gap: clamp(0.6rem, 3vw, 1.4rem); justify-content: center; flex-wrap: wrap; }
            .rw-pic { width: clamp(96px, 26vw, 140px); aspect-ratio: 1; border-radius: 26px; border: 5px solid var(--rw-accent, #6c5ce7); background: #f3f0ff; font-size: clamp(3.4rem, 12vw, 5rem);
                cursor: pointer; box-shadow: 0 7px 0 var(--rw-dark, #4834d4); font-family: inherit; }
            .rw-pic:active, .rw-tile:active { transform: translateY(4px); box-shadow: 0 2px 0 var(--rw-dark, #4834d4); }
            .rw-pic.dim, .rw-tile.dim { opacity: 0.35; }
            .rw-picture { font-size: clamp(4rem, 16vw, 6rem); line-height: 1; cursor: pointer; background: none; border: none; }
            .rw-slots { display: flex; gap: 0.4rem; padding: 0.4rem; border-radius: 18px; }
            .rw-slot { position: relative; min-width: 1.2em; height: 1.5em; padding: 0 0.1em; border-bottom: 6px solid #2F3542; font-size: clamp(2.4rem, 11vw, 4.2rem); font-weight: 900; text-align: center; line-height: 1.4; }
            .rw-slot.snd { color: var(--rw-accent, #6c5ce7); border-bottom-color: var(--rw-accent, #6c5ce7); }
            .rw-slot.magic::after { content: '✨'; position: absolute; top: -0.55em; right: -0.2em; font-size: 0.45em; }
            .rw-slot.next { border-bottom-color: #0984e3; background: rgba(116,185,255,0.25); border-radius: 10px 10px 0 0; }
            .rw-tile { width: clamp(68px, 17vw, 88px); aspect-ratio: 1; border-radius: 20px; border: 5px solid var(--rw-accent, #6c5ce7); background: #fff; color: #2F3542; font-family: inherit;
                font-size: clamp(2.2rem, 8.5vw, 3rem); font-weight: 900; cursor: pointer; box-shadow: 0 7px 0 var(--rw-dark, #4834d4); }
            .rw-pop { font-weight: 900; font-size: clamp(1.2rem, 4.5vw, 1.6rem); color: var(--rw-dark, #4834d4); min-height: 1.6em; text-align: center; }
        </style>
        <div class="rw rw-${cfg.key}">
            <div class="rw-scene" id="rw-scene"></div>
            <div class="rw-card" id="rw-card"></div>
        </div>`;

    const card = shell.stage.querySelector('#rw-card');
    const scene = cfg.scene(shell.stage.querySelector('#rw-scene'), shell);
    nextRound();

    // The word with its sound's letters marked, built with DOM nodes (never innerHTML).
    function markSound(el, item) {
        const marks = new Set(soundIndexes(label(item), item.sound));
        [...label(item)].forEach((ch, i) => {
            if (marks.has(i)) {
                const s = document.createElement('span');
                s.className = 'rw-snd';
                s.textContent = ch;
                el.appendChild(s);
            } else el.appendChild(document.createTextNode(ch));
        });
    }

    // READ rounds never say the word (that would skip the reading); WRITE rounds say it.
    function speakPrompt() {
        if (mode === 'read') say('Read the word. Find its picture!');
        else sayItem(current);
    }

    function nextRound() {
        current = targets[step];
        mode = step % 2 === 0 || lettersToWrite(label(current), current.sound) > MAX_LETTERS_TO_WRITE ? 'read' : 'write';
        misses = 0;
        card.innerHTML = '';
        if (mode === 'read') buildRead(); else buildWrite();
        speakPrompt();
        animate(card, [{ transform: 'scale(0.9)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300, fill: 'none' });
        busy = false;
    }

    // Two other pictures. Words that start the same come first, then words with the same sound,
    // so the first letter or the marked sound alone does not give the answer away.
    function otherPictures() {
        const word = label(current);
        const candidates = [...new Set([...pool, ...spares])].filter(i => label(i) !== word && i.emoji !== current.emoji);
        const rank = i => (label(i)[0] === word[0] ? 0 : 2) + (i.sound === current.sound ? 0 : 1) + Math.random() * 0.9;
        const out = [];
        for (const item of candidates.map(i => ({ i, r: rank(i) })).sort((a, b) => a.r - b.r).map(x => x.i)) {
            if (out.length >= 2) break;
            if (!out.some(o => label(o) === label(item) || o.emoji === item.emoji)) out.push(item);
        }
        return out;
    }

    function buildRead() {
        shell.prompt.textContent = cfg.readPrompt || 'Read it 👀 Find the picture';
        const sign = document.createElement('div');
        sign.className = 'rw-sign';
        sign.setAttribute('aria-label', 'Word to read');
        markSound(sign, current);
        const row = document.createElement('div');
        row.className = 'rw-row';
        const pop = document.createElement('div');
        pop.className = 'rw-pop';
        card.append(sign, row, pop);
        shuffle([current, ...otherPictures()]).forEach((item, i) => {
            const pic = document.createElement('button');
            pic.className = 'rw-pic';
            pic.textContent = item.emoji;
            pic.dataset.word = label(item);
            pic.setAttribute('aria-label', `Picture ${i + 1}`);
            pic.addEventListener('click', () => choosePicture(pic, item, sign, pop));
            row.appendChild(pic);
        });
        shell.setHint(() => glow(row.querySelector(`[data-word="${label(current)}"]`)));
    }

    async function choosePicture(pic, item, sign, pop) {
        if (busy || pic.classList.contains('dim')) return;
        if (label(item) !== label(current)) {
            sfx.boing();
            wiggle(pic);
            pic.classList.add('dim');
            say(label(item));
            pop.textContent = `That's ${label(item)}. Read the word again!`;
            missed();
            if (misses >= 2) glow(card.querySelector(`[data-word="${label(current)}"]`));
            return;
        }
        busy = true;
        shell.clearHint();
        pop.textContent = '';
        sign.classList.add('done');
        burstAt(pic, { chars: [current.emoji, '✨'], count: 10 });
        await win(sign);
    }

    function buildWrite() {
        shell.prompt.textContent = cfg.writePrompt || 'Write it ✏️ Fill in the letters';
        const picture = document.createElement('button');
        picture.className = 'rw-picture';
        picture.textContent = current.emoji;
        picture.setAttribute('aria-label', 'Hear the word');
        picture.addEventListener('click', () => sayItem(current));
        const slots = document.createElement('div');
        slots.className = 'rw-slots';
        slots.setAttribute('aria-label', 'Letters of the word');
        const parts = wordSlots(label(current), current.sound);
        const magicAt = findItem(current.sound)?.split ? parts.map(p => p.sound).lastIndexOf(true) : -1;
        parts.forEach((part, i) => {
            const slot = document.createElement('span');
            slot.className = 'rw-slot';
            slot.dataset.want = part.text;
            if (part.sound) {
                slot.textContent = part.text;
                slot.classList.add('snd', 'filled');
                // Magic e: the e sparkles, because it is what changes the vowel's sound.
                if (i === magicAt) slot.classList.add('magic');
            }
            slots.appendChild(slot);
        });
        const row = document.createElement('div');
        row.className = 'rw-row';
        card.append(picture, slots, row);

        const needed = parts.filter(p => !p.sound).map(p => p.text);
        const decoys = shuffle([...LETTERS].filter(l => !needed.includes(l))).slice(0, 2);
        shuffle([...needed, ...decoys]).forEach(letter => {
            const tile = document.createElement('button');
            tile.className = 'rw-tile';
            tile.textContent = letter;
            tile.setAttribute('aria-label', `Letter ${letter}`);
            tile.addEventListener('click', () => placeLetter(tile, slots));
            row.appendChild(tile);
        });
        markNext(slots);
        shell.setHint(() => glow(tileFor(slots)));
    }

    const nextSlot = slots => slots.querySelector('.rw-slot:not(.filled)');

    function markNext(slots) {
        slots.querySelectorAll('.rw-slot').forEach(s => s.classList.remove('next'));
        nextSlot(slots)?.classList.add('next');
    }

    function tileFor(slots) {
        const want = nextSlot(slots)?.dataset.want;
        return [...card.querySelectorAll('.rw-tile')].find(t => t.style.visibility !== 'hidden' && t.textContent === want);
    }

    async function placeLetter(tile, slots) {
        const slot = nextSlot(slots);
        if (busy || !slot || tile.style.visibility === 'hidden') return;
        if (tile.textContent !== slot.dataset.want) {
            // It may belong in a later slot, so it wiggles back rather than being dimmed.
            sfx.boing();
            wiggle(tile);
            wiggle(slot);
            missed();
            if (misses >= 2) glow(tileFor(slots));
            return;
        }
        sfx.clink();
        slot.textContent = tile.textContent;
        slot.classList.add('filled');
        tile.style.visibility = 'hidden';
        animate(slot, [{ transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { duration: 250, fill: 'none' });
        markNext(slots);
        if (nextSlot(slots)) return;
        busy = true;
        shell.clearHint();
        slots.classList.add('done');
        await win(slots);
    }

    function missed() {
        if (misses === 0) recordResult(current.id, false);
        misses++;
    }

    // Read it again to check: the finished word is said while it glows, then the scene moves on.
    async function win(wordEl) {
        if (misses === 0) { recordResult(current.id, true); firstTries++; }
        sfx.lock();
        sayItem(current);
        burstAt(wordEl, { colors: ['#FFE66D', '#a29bfe', '#fff'], count: 16 });
        step++;
        shell.setProgress(step);
        if (misses > 0) shell.pips[step - 1].classList.add('silver');
        await shell.wait(700);
        await scene.advance(step);
        await shell.wait(1100);
        if (!shell.alive) return;
        if (step < ROUNDS) nextRound(); else complete();
    }

    async function complete() {
        card.innerHTML = '';
        sfx.powerUp();
        const finale = await scene.finale(title => { shell.prompt.textContent = title; say(title); });
        await shell.wait(1200);
        if (!shell.alive) return;
        shell.showReward({
            emoji: finale.emoji,
            title: finale.title,
            subtitle: firstTries ? '⭐'.repeat(firstTries) : '',
            forceSticker: firstTries === ROUNDS,
            onAgain: cfg.again
        });
    }

    return shell;
}
