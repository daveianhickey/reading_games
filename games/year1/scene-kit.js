// Scene kit for the read-and-write games (Dragon Hatch, Bifrost Bridge, Bot Lab).
// Each scene is one SVG drawn in a fixed design box (WORLD, 800 × 300). A "camera" picks which part
// of it to show and fits it to whatever shape the scene has on screen, so the same art works as the
// thin strip above the cards and as the full-screen finale, on a phone or a tablet. The backdrop is
// painted well past the design box so a tall phone screen never shows an empty edge.
//
// Actors are <g> groups. Position an actor with an outer group's transform attribute and animate an
// inner group (CSS / Web Animations transforms replace the transform attribute of the element they
// run on). Effects: shake, flash, lightning bolts, embers, shards; all are softened when the
// device asks for reduced motion.
import { animate, reducedMotion, burstAt } from '../../phonics/engine.js';

export const WORLD = { w: 800, h: 300 };
const NS = 'http://www.w3.org/2000/svg';
const FULL = { x: 0, y: 0, w: WORLD.w, h: WORLD.h };

// Filters shared by every scene: soft glow (light sources) and strong glow (lightning, fire).
const DEFS = `
    <filter id="sk-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="sk-glow-big" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="sk-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>`;

const CSS = `
    .sk-scene { position: relative; overflow: hidden; }
    .sk-svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
    .sk-flash { position: absolute; inset: 0; pointer-events: none; opacity: 0; mix-blend-mode: screen; }
    .sk-svg .fb { transform-box: fill-box; transform-origin: center; }
    .sk-svg .fb-base { transform-box: fill-box; transform-origin: 50% 100%; }
    .sk-ember { animation: sk-rise var(--dur, 4s) linear var(--delay, 0s) infinite; opacity: 0; }
    @keyframes sk-rise { 0% { transform: translate(0, 0); opacity: 0; } 15% { opacity: 1; } 100% { transform: translate(var(--dx, 10px), var(--dy, -180px)); opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { .sk-ember { animation: none; opacity: .6; } }
`;

function ensureStyles() {
    if (document.getElementById('sk-styles')) return;
    const style = document.createElement('style');
    style.id = 'sk-styles';
    style.textContent = CSS;
    document.head.appendChild(style);
}

export function svgEl(tag, attrs = {}, parent = null) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    if (parent) parent.appendChild(el);
    return el;
}

const rand = (a, b) => a + Math.random() * (b - a);
const ease = k => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);

// el: the scene element (its size decides the camera's shape). art: { defs, backdrop, actors } SVG markup.
export function createStage(el, shell, art) {
    ensureStyles();
    el.classList.add('sk-scene');
    el.innerHTML = `
        <svg class="sk-svg" xmlns="${NS}" viewBox="0 0 ${WORLD.w} ${WORLD.h}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <defs>${DEFS}${art.defs || ''}</defs>
            <g class="sk-back">${art.backdrop || ''}</g>
            <g class="sk-actors">${art.actors || ''}</g>
            <g class="sk-fx"></g>
        </svg>
        <div class="sk-flash"></div>`;
    const svg = el.querySelector('svg');
    const fx = svg.querySelector('.sk-fx');
    const flashEl = el.querySelector('.sk-flash');
    const calm = reducedMotion();

    // ---- Camera ----
    let focus = { ...FULL }, move = null, lastKey = '';
    function apply() {
        const W = el.clientWidth || WORLD.w, H = el.clientHeight || WORLD.h;
        const a = W / H;
        let w = focus.w, h = focus.h;
        if (w / h < a) w = h * a; else h = w / a;
        const box = `${(focus.x + focus.w / 2 - w / 2).toFixed(1)} ${(focus.y + focus.h / 2 - h / 2).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`;
        if (box !== lastKey) { svg.setAttribute('viewBox', box); lastKey = box; }
    }
    function tick() {
        if (move) {
            const k = Math.min(1, (performance.now() - move.t0) / move.ms);
            const e = ease(k);
            focus = Object.fromEntries(Object.keys(move.from).map(key => [key, move.from[key] + (move.to[key] - move.from[key]) * e]));
            if (k >= 1) { const done = move.done; move = null; done(); }
        }
        apply();
    }
    apply();
    // Re-fit every frame: the scene grows into the finale with a CSS transition, and phones rotate.
    if (typeof requestAnimationFrame === 'function') shell.loop(() => { tick(); });

    const stage = {
        el, svg, fx,
        $: sel => svg.querySelector(sel),
        // Move the camera so that `to` ({ x, y, w, h } in design units) fills the scene.
        camera(to = FULL, ms = 900) {
            if (move) move.done();
            if (calm || ms <= 0 || typeof requestAnimationFrame !== 'function') { focus = { ...to }; apply(); return Promise.resolve(); }
            return new Promise(done => { move = { from: { ...focus }, to: { ...to }, t0: performance.now(), ms, done }; });
        },
        wide: () => stage.camera(FULL, 900),

        // Shake the whole scene. power is in pixels.
        shake(power = 8, ms = 450) {
            if (calm) return Promise.resolve();
            const frames = Array.from({ length: 8 }, (_, i) => {
                const p = power * (1 - i / 8);
                return { transform: `translate(${rand(-p, p).toFixed(1)}px, ${rand(-p, p).toFixed(1)}px)` };
            });
            return animate(el, [...frames, { transform: 'translate(0, 0)' }], { duration: ms, fill: 'none' });
        },
        // A light flash over the scene. Never brighter than `peak` and never faster than 3 a second
        // (photosensitivity guidance), and dimmer still with reduced motion.
        flash(color = '#fff', ms = 450, peak = 0.75) {
            flashEl.style.background = color;
            const top = calm ? Math.min(peak, 0.25) : peak;
            return animate(flashEl, [{ opacity: 0 }, { opacity: top, offset: 0.15 }, { opacity: 0 }], { duration: Math.max(ms, 340), fill: 'none' });
        },
        // A jagged lightning bolt from (x1, y1) to (x2, y2), with a fork.
        async bolt(x1, y1, x2, y2, { color = '#e0f7ff', glow = '#7fdbff', width = 5, ms = 420 } = {}) {
            const pts = [[x1, y1]];
            const n = 7;
            for (let i = 1; i < n; i++) {
                const k = i / n;
                pts.push([x1 + (x2 - x1) * k + rand(-22, 22), y1 + (y2 - y1) * k + rand(-6, 6)]);
            }
            pts.push([x2, y2]);
            const fk = pts[3];
            const fork = [fk, [fk[0] + rand(-50, 50), fk[1] + rand(30, 60)], [fk[0] + rand(-70, 70), fk[1] + rand(60, 100)]];
            const g = svgEl('g', { filter: 'url(#sk-glow-big)' }, fx);
            const line = p => p.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ');
            svgEl('polyline', { points: line(pts), fill: 'none', stroke: glow, 'stroke-width': width * 2.4, 'stroke-linejoin': 'round', opacity: 0.6 }, g);
            svgEl('polyline', { points: line(pts), fill: 'none', stroke: color, 'stroke-width': width, 'stroke-linejoin': 'round' }, g);
            svgEl('polyline', { points: line(fork), fill: 'none', stroke: color, 'stroke-width': width * 0.5, 'stroke-linejoin': 'round' }, g);
            await animate(g, [{ opacity: 1 }, { opacity: 0.3, offset: 0.3 }, { opacity: 1, offset: 0.45 }, { opacity: 0 }], { duration: ms, fill: 'none' });
            g.remove();
        },
        // Glowing dots drifting up for ever (embers, snow-sparks). area: { x, y, w } in design units.
        embers(count, { area = { x: 0, y: 290, w: 800 }, colors = ['#ff9f43', '#ff6b00', '#ffd23f'], rise = 200, size = [1.2, 3] } = {}) {
            const g = svgEl('g', { filter: 'url(#sk-glow)' }, svg.querySelector('.sk-back'));
            for (let i = 0; i < count; i++) {
                const c = svgEl('circle', { cx: rand(area.x, area.x + area.w).toFixed(1), cy: area.y, r: rand(...size).toFixed(1), fill: colors[i % colors.length], class: 'sk-ember' }, g);
                c.style.setProperty('--dur', `${rand(3, 6).toFixed(1)}s`);
                c.style.setProperty('--delay', `${rand(-6, 0).toFixed(1)}s`);
                c.style.setProperty('--dx', `${rand(-40, 40).toFixed(0)}px`);
                c.style.setProperty('--dy', `${-rand(rise * 0.6, rise).toFixed(0)}px`);
            }
            return g;
        },
        // Pieces that fly out from (x, y) and fade: egg shell, rock, metal.
        async shards(x, y, { count = 8, fill = '#2b1d3a', stroke = '#ffb142', spread = 130, size = 14 } = {}) {
            const all = [];
            for (let i = 0; i < count; i++) {
                const a = (Math.PI * 2 * i) / count + rand(-0.3, 0.3);
                const s = size * rand(0.6, 1.3);
                const p = svgEl('polygon', {
                    points: `0,${-s} ${s * 0.8},${s * 0.6} ${-s * 0.7},${s * 0.5}`,
                    fill, stroke, 'stroke-width': 1.5, transform: `translate(${x},${y})`
                }, fx);
                const inner = svgEl('g', {}, fx);
                inner.appendChild(p);
                const d = spread * rand(0.6, 1.1);
                all.push(animate(inner, [
                    { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
                    { transform: `translate(${(Math.cos(a) * d).toFixed(0)}px, ${(Math.sin(a) * d - 40).toFixed(0)}px) rotate(${rand(-300, 300).toFixed(0)}deg)`, opacity: 0 }
                ], { duration: rand(700, 1100), easing: 'cubic-bezier(.2,.7,.4,1)' }).then(() => inner.remove()));
            }
            await Promise.all(all);
        },
        // An expanding ring (shockwave, magic circle) at (x, y).
        async ring(x, y, { color = '#fff', r = 120, width = 6, ms = 700, squash = 0.35 } = {}) {
            const outer = svgEl('g', { transform: `translate(${x},${y}) scale(1,${squash})` }, fx);
            // non-scaling-stroke keeps the line thin while the circle grows.
            const c = svgEl('circle', { r: 10, fill: 'none', stroke: color, 'stroke-width': width, 'vector-effect': 'non-scaling-stroke', filter: 'url(#sk-glow)', class: 'fb' }, outer);
            await animate(c, [{ transform: 'scale(1)', opacity: 1 }, { transform: `scale(${r / 10})`, opacity: 0 }], { duration: ms, easing: 'ease-out' });
            outer.remove();
        }
    };
    // Particles (engine burst) from a point in design units.
    stage.burstAtPoint = (x, y, opts) => {
        const dot = svgEl('circle', { cx: x, cy: y, r: 2, fill: 'none' }, fx);
        burstAt(dot, opts);
        dot.remove();
    };
    return stage;
}

// A point on the quadratic curve p0 → p2 with control point p1, at t (0–1).
export function quadPoint([x0, y0], [x1, y1], [x2, y2], t) {
    const u = 1 - t;
    return [u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2];
}

// The finale's reward card shows the thing he made (his dragon, his robot, the hammer) as a picture
// with its name, instead of an emoji.
export function trophy(svgMarkup, name, kind) {
    return `<div class="rw-trophy"><svg viewBox="${svgMarkup.viewBox}" aria-hidden="true">${svgMarkup.defs ? `<defs>${svgMarkup.defs}</defs>` : ''}${svgMarkup.body}</svg>
        <div class="rw-trophy-name">${name}</div>${kind ? `<div class="rw-trophy-kind">${kind}</div>` : ''}</div>`;
}
