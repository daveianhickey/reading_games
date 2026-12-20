// Torch Quest runner: the side-scrolling part. Torch runs on his own, one tap jumps.
// Bumps and falls only spill bolts; hearts are decided by the word gates (run.js).
import { GROUND_Y } from './level.js';

export const VIEW = { w: 400, h: 225 };
const SPEED = 110;
const TURBO_SPEED = 175;   // car mode
const MAGNET = 42;         // car mode pulls in bolts from this far away
const RAMP_W = 48, RAMP_H = 24, RAMP_V = -330; // ramp size and the car's launch speed
// Ground the ramp jump covers: the ramp, the flight and the landing. Kept clear of holes and crates.
const RAMP_SPAN = RAMP_W + 260;
const GRAVITY = 720;
const JUMP_V = -265;
const GATE_STOP = 52;   // Torch stops this far in front of a gate
const COYOTE = 0.09;    // seconds after running off an edge when a jump still counts
const BUFFER = 0.14;    // a tap just before landing still jumps
export const RESPAWN_BACK = 140; // was 55: he came back too close to the hole
export const SPRING_V = -340;    // a spring pad's launch speed: high enough for the sky path (World 6)
const STOMP_V = -230;            // bounce off a stomped drone
export const STOMP_BOLTS = 3;
// Jet mode: all three hearts at the last gate. Torch transforms into a jet and flies the last
// stretch to the flag, over everything, along a trail of sky bolts, then lands by the flag.
export const PLANE_SPEED = 190, PLANE_Y = GROUND_Y - 78, PLANE_EXTRA = 520;
export const BOULDER_V = 45;     // a boulder's rolling speed towards him (World 7)
export const BOULDER_NEAR = 170; // it starts rolling when he is this close

// 12×16 pixel maps. R red, D dark red, Y yellow, B visor, K dark, G grey.
const BODY = [
    '...RRRRRR...',
    '..RRRRRRRR..',
    '..RBBBBBBR..',
    '..RBKBBKBR..',
    '..RRRRRRRR..',
    '...GGGGGG...',
    '.YRRRRRRRRY.',
    'YYRRRYYRRRYY',
    'G.RRRYYRRR.G',
    'G.RRRRRRRR.G',
    '..RRRRRRRR..',
    '..DDDDDDDD..'
];
const LEGS = {
    stand: ['..GG....GG..', '..GG....GG..', '.KKK....KKK.', '.KKK....KKK.'],
    runA: ['..GG...GG...', '.GG.....GG..', 'KKK.....KKK.', '............'],
    runB: ['...GG..GG...', '...GG..GG...', '..KKK..KKK..', '..KKK..KKK..'],
    jump: ['..GG....GG..', '.KKK....KKK.', '............', '............']
};
// Car mode, 16×9: Torch transformed (the robot-to-car change from the stories).
const CAR = [
    '....RRRRRR......',
    '...RBBBBBBR.....',
    '..RBBKBBBBBRR...',
    'RRRRRRRRRRRRRRRY',
    'RYYYYRRRRRYYYYRY',
    'RRRRRRRRRRRRRRRR',
    'DDKKKDDDDDDKKKDD',
    '..KGK......KGK..',
    '...K........K...'
];
// Jet mode, 20×9: Torch as a little red jet with yellow wings.
const PLANE = [
    '..Y.................',
    '..YY.....RRRRR......',
    '..YRRRRRRRBBBBRR....',
    'RRRRRRRRRRBBKBBRRR..',
    'DRRRRRRRRRRRRRRRRRRY',
    '.DDDDYYYYYYYYDDDDDD.',
    '.......YYYYYY.......',
    '........YYYY........',
    '.........KK.........'
];
const COLORS = { R: '#e8402f', D: '#9c1f1a', Y: '#ffd23f', B: '#7fe3ff', K: '#1d2433', G: '#9aa5b1' };

function drawSprite(ctx, rows, x, y, scale = 2) {
    rows.forEach((row, r) => {
        for (let c = 0; c < row.length; c++) {
            const col = COLORS[row[c]];
            if (!col) continue;
            ctx.fillStyle = col;
            ctx.fillRect(x + c * scale, y + r * scale, scale, scale);
        }
    });
}

// Boss drone, 16×10. P purple, Q dark purple, E red eye, W white, G grey.
const BOSS = [
    'GGGG........GGGG',
    '..G..........G..',
    '..QQQQQQQQQQQQ..',
    '.QPPPPPPPPPPPPQ.',
    'QPPPWWWWWWWWPPPQ',
    'QPPPWEEEEEEWPPPQ',
    'QPPPWWWWWWWWPPPQ',
    '.QPPPPPPPPPPPPQ.',
    '..QQ.QQQQQQ.QQ..',
    '..G..G....G..G..'
];
const BOSS_COLORS = { P: '#6c3fb5', Q: '#3b2170', E: '#ff3b3b', W: '#e9edf5', G: '#9aa5b1' };
// Scorch, Darkstorm's dragon-bot (World 6 boss), 20×12. Its colours change with each phase.
const DRAGON = [
    '..WW............WW..',
    '...PP....QQ....PP...',
    '....PPP.QPPQ.PPP....',
    '.....PPPPPPPPPP.....',
    '..PPPPPPPPPPPPPPPP..',
    '.PPPQQPPPPPPPPQQPPP.',
    'PPPQQQPPWEEWPPQQQPPP',
    'PP.QQ.PPPPPPPP.QQ.PP',
    'P......PWWWWP......P',
    '........PPPP........',
    '.......GG..GG.......',
    '.......G....G.......'
];
// Phase 1 orange, phase 2 red, phase 3 white-hot blue: Scorch gets faster as it changes.
const DRAGON_PHASES = [
    { P: '#e8702f', Q: '#9c3f1a', E: '#ffe14d', W: '#fff3c4', G: '#9aa5b1' },
    { P: '#d62f2f', Q: '#7a1414', E: '#ffe14d', W: '#ffd0c4', G: '#9aa5b1' },
    { P: '#7fd4ff', Q: '#2f6fd6', E: '#ffffff', W: '#e9f6ff', G: '#c9d3e0' }
];

// Skyjaw, a pterodactyl-bot (World 7 boss), 20×12: crest, beak, wide wings. Drops rocks.
const PTERO = [
    '.......QQQ..........',
    '........QPPP........',
    'P.......PWEP.......P',
    'PP....WWPPPP......PP',
    '.PPP.WW.PPPP....PPP.',
    '..PPPPPPPPPPPPPPPP..',
    '...QQPPPPPPPPPPQQ...',
    '....QQQPPPPPPQQQ....',
    '.......PPPPPP.......',
    '........PPPP........',
    '.......GG..GG.......',
    '.......G....G.......'
];
// Phase 1 teal, phase 2 amber, phase 3 red-hot.
const PTERO_PHASES = [
    { P: '#3fae9a', Q: '#1f6b5e', E: '#ffe14d', W: '#f2e6c9', G: '#9aa5b1' },
    { P: '#e0a030', Q: '#8d5a00', E: '#ff3b3b', W: '#fff3c4', G: '#9aa5b1' },
    { P: '#d63f2f', Q: '#7a1414', E: '#ffffff', W: '#ffd0c4', G: '#c9d3e0' }
];
const BOSS_LOOKS = {
    dragon: { map: DRAGON, phases: DRAGON_PHASES },
    ptero: { map: PTERO, phases: PTERO_PHASES }
};

// One look per world. sky: bands top to bottom; far/near: parallax silhouettes.
export const THEMES = {
    scrap: { sky: ['#2b3a67', '#3f5490', '#6a7fb5', '#f2a65a', '#f7c98b'], sun: '#ffe9a8', far: '#3b3f63', near: '#2a2d48',
        ground: '#4a3b35', top: '#8d6e52', seam: '#3a2e2a', crate: ['#b5793a', '#6e4520'], hole: '#141826' },
    rain: { sky: ['#4b5563', '#5d6b7a', '#6f7f8f', '#8796a5', '#9aa8b5'], sun: null, far: '#46525f', near: '#323c47',
        ground: '#3d4650', top: '#c9a227', seam: '#2c333b', crate: ['#5f7d95', '#33485a'], hole: '#11161c', rain: true, rails: true },
    park: { sky: ['#0b1026', '#121a3a', '#1a2550', '#22305f', '#2b3b6e'], sun: '#f4f1c9', far: '#13301f', near: '#0c2215',
        ground: '#1f3a24', top: '#3f7d3a', seam: '#16291a', crate: ['#7a5a3a', '#4a3520'], hole: '#05070d', stars: true, trees: true },
    port: { sky: ['#1f6f8b', '#2a86a5', '#46a3bf', '#86c5d6', '#bfe3ea'], sun: '#fff6c9', far: '#2f5d6e', near: '#21414d',
        ground: '#52524f', top: '#8a8a84', seam: '#3a3a37', crate: ['#c0392b', '#7d241b'], hole: '#0e3b4a', drums: true, sea: true },
    storm: { sky: ['#1a0f2e', '#2a1745', '#3b1f5c', '#4c2873', '#5d318a'], sun: null, far: '#2b1a45', near: '#1c112e',
        ground: '#2b2440', top: '#7b5cc4', seam: '#1e1930', crate: ['#5b5f73', '#33364a'], hole: '#07040d', rain: true, lightning: true },
    // World 6: a volcano at dusk. Holes and chasms are lava; embers drift up.
    peak: { sky: ['#1b1036', '#3b1a4f', '#6b2a5c', '#b5485a', '#f08a4b'], sun: '#ffd27a', far: '#3a1f45', near: '#24122e',
        ground: '#3b2f3a', top: '#c0632f', seam: '#2a2029', crate: ['#7d6b7d', '#4a3d4a'], hole: '#ff5a1a', lava: true, embers: true },
    // World 7: a dinosaur dig at sunset. Mesas far off, ferns near, sandy ground with fossil bones,
    // tar pits for holes, pterosaurs gliding past.
    fossil: { sky: ['#3a1c3f', '#7a2e4a', '#c0543a', '#ec8a3c', '#f7c46b'], sun: '#fff0b3', far: '#8a4a2e', near: '#2f4a1f',
        ground: '#b07a45', top: '#e0b070', seam: '#8d5a32', crate: ['#9a7a55', '#5e4630'], hole: '#1a120c',
        nearTrees: true, tar: true, bones: true, pteros: true }
};

const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

export function createGame({ course, canvas, hooks = {}, autoJump = false, theme = 'scrap', boss = null, flips = true }) {
    course.ramps = course.ramps || [];
    course.ledges = course.ledges || [];
    course.springs = course.springs || [];
    course.platforms = course.platforms || [];
    course.drones = course.drones || [];
    course.boulders = course.boulders || [];
    // Height of a floating platform now: sky platforms are still, chasm stones bob up and down.
    const platY = p => (p.amp ? p.y + p.amp * Math.sin(time * Math.PI * 2 / p.period + p.phase) : p.y);
    const droneY = d => d.y + Math.sin(time * 3 + d.x) * 3;
    const bossPhases = boss?.phases || 1;
    // Height of the ground under x: raised ground (World 5 ledges) or the normal floor.
    const floorAt = x => { const l = course.ledges.find(k => x >= k.x && x <= k.x + k.w); return l ? GROUND_Y - l.h : GROUND_Y; };
    const T = THEMES[theme] || THEMES.scrap;
    let ctx = null;
    try { ctx = canvas?.getContext?.('2d') || null; } catch (e) { ctx = null; }
    const torch = { x: 60, y: GROUND_Y, vy: 0, grounded: true };
    let mode = 'run'; // 'run' | 'gate' | 'finish'
    let gateI = 0, time = 0, knock = 0, blink = 0, sinceGround = 0, jumpBuffer = 0, ready = 0, flash = 0;
    let flight = null; // { t, total } while the car is in the air off a ramp
    let sparkle = 0;
    let standing = null; // platform under his feet
    let planeT = 0;
    const bossHit = { t: 0 };
    let raf = null, last = 0;

    const game = {
        bolts: 0,
        torch,
        get mode() { return mode; },
        get gateIndex() { return gateI; },
        // Boss stages: how many hits Darkstorm's drone can still take (shown as a bar).
        bossHp: boss ? boss.hp : 0,
        turbo: false,
        // Reading streak reward: faster and pulls in bolts. Boxes still have to be jumped.
        setTurbo(on) { game.turbo = !!on; },
        get flying() { return !!flight; },
        plane: false,
        // All three hearts at the last gate: jet mode to the flag. The course gets a longer last
        // stretch with a trail of sky bolts, so the flight is long enough to enjoy.
        setPlane() {
            if (game.plane) return;
            game.plane = true; game.turbo = false; flight = null; planeT = 0;
            const from = Math.max(torch.x + 60, course.flagX - 60);
            course.flagX += PLANE_EXTRA;
            course.length = (course.length || 0) + PLANE_EXTRA;
            for (let x = from; x < course.flagX - 160; x += 26) course.bolts.push({ x, y: PLANE_Y - 4 + Math.round(Math.sin(x / 40) * 10), taken: false });
        },

        // Five right in a row: a ramp just past the gate he is at. The stretch it covers is
        // cleared of holes and crates, and a trail of bolts follows the jump.
        addRamp() {
            const gate = course.gates[gateI] || course.gates[course.gates.length - 1];
            const x = Math.max(torch.x + 70, gate ? gate.x + 40 : torch.x + 70);
            const clear = o => o.x + (o.w || 16) < x - 10 || o.x > x + RAMP_SPAN;
            for (const list of [course.gaps, course.crates, course.ledges, course.springs, course.platforms, course.drones, course.boulders]) {
                for (let i = list.length - 1; i >= 0; i--) if (!clear(list[i])) list.splice(i, 1);
            }
            const ramp = { x, w: RAMP_W, h: RAMP_H, used: false };
            course.ramps.push(ramp);
            // Bolts along the flight path (launch from the ramp top at car speed).
            for (let k = 1; k <= 7; k++) {
                const t = k * 0.13;
                course.bolts.push({ x: x + RAMP_W + TURBO_SPEED * t, y: GROUND_Y - RAMP_H + RAMP_V * t + 360 * t * t - 14, taken: false });
            }
            return ramp;
        },
        hitBoss() { if (boss && game.bossHp > 0) { game.bossHp--; bossHit.t = 0.5; } },
        // Boss phase (1…phases): goes up as the boss loses health. Scorch (World 6) has 3.
        get bossPhase() { return boss ? Math.min(bossPhases, 1 + Math.floor((boss.hp - game.bossHp) * bossPhases / boss.hp)) : 1; },
        // The platform he is standing on, if any (World 6 sky path and chasm stones).
        get platform() { return standing; },

        jump() { if (mode === 'run') jumpBuffer = BUFFER; },

        // Called once the gate's question is over (right or wrong): the door opens.
        openGate() {
            if (course.gates[gateI]) course.gates[gateI].open = true;
            gateI++;
            if (mode === 'gate') mode = 'run';
        },

        toCheckpoint(checkpointAfter) {
            gateI = checkpointAfter;
            course.gates.forEach((g, i) => { g.open = i < checkpointAfter; });
            Object.assign(torch, { x: course.checkpointX, y: GROUND_Y, vy: 0, grounded: true });
            knock = 0; blink = 1; mode = 'run';
        },

        step(dt) {
            time += dt;
            if (mode !== 'run') return;
            blink = Math.max(0, blink - dt);
            jumpBuffer = Math.max(0, jumpBuffer - dt);
            // After a fall he stands still for a moment, so he can see the hole coming.
            if (ready > 0) { ready -= dt; return; }
            if (game.plane) {
                // Jet: nothing on the ground can touch him. Up, along, and down by the flag.
                planeT += dt;
                knock = 0;
                torch.x += PLANE_SPEED * dt;
                const landing = course.flagX - torch.x < 150;
                torch.y += ((landing ? GROUND_Y : PLANE_Y) - torch.y) * Math.min(1, dt * 2.5);
                torch.vy = 0;
                torch.grounded = landing && torch.y > GROUND_Y - 1;
                for (const b of course.bolts) {
                    if (b.taken || Math.abs(b.x - torch.x) > 22 || Math.abs(b.y - (torch.y - 8)) > 26) continue;
                    b.taken = true;
                    game.bolts++;
                    hooks.onBolt?.(game.bolts);
                }
                if (torch.x >= course.flagX) { torch.y = GROUND_Y; mode = 'finish'; hooks.onFinish?.(); }
                return;
            }
            if (knock > 0) { knock -= dt; torch.x -= 90 * dt; } else torch.x += (game.turbo ? TURBO_SPEED : SPEED) * dt;

            if (autoJump && torch.grounded) {
                const ahead = torch.x + 14;
                const car = game.turbo;
                const lead = car ? 1.6 : 1;
                const onFloor = torch.y >= GROUND_Y - 1;
                if (course.gaps.some(g => !g.bridged && !g.chasm && torch.x + 14 * lead > g.x && torch.x < g.x)
                    || course.crates.some(c => !c.broken && torch.x + (c.h > 16 ? (car ? 45 : 30) : (car ? 30 : 22)) > c.x && torch.x < c.x)
                    || (onFloor && course.ledges.some(l => torch.x + (car ? 40 : 28) > l.x && torch.x < l.x))
                    // World 6: hop onto a chasm's stone (the car takes off earlier, it flies further),
                    || (onFloor && !standing && course.gaps.some(g => g.chasm && !g.bridged && torch.x + (car ? 60 : 14) > g.x && torch.x < g.x))
                    // then off it; from one sky platform to the next; over a drone.
                    || (standing && standing.amp && torch.x > standing.x + standing.w - 20)
                    || (standing && !standing.amp && torch.x > standing.x + standing.w - (car ? 10 : 14)
                        && course.platforms.some(p => p !== standing && !p.amp && p.x > standing.x && p.x - (standing.x + standing.w) < 60))
                    || course.drones.some(d => d.alive && torch.x + (car ? 45 : 30) > d.x && torch.x < d.x)
                    // World 7: a boulder rolling at him (it closes the gap faster, so jump a bit sooner).
                    || course.boulders.some(b => !b.gone && torch.x + (car ? 50 : 36) > b.x && torch.x < b.x)) jumpBuffer = BUFFER;
            }
            if (jumpBuffer > 0 && (torch.grounded || sinceGround < COYOTE) && torch.vy >= 0) {
                torch.vy = JUMP_V; torch.grounded = false; sinceGround = COYOTE; jumpBuffer = 0;
                hooks.onJump?.();
            }

            // On a ramp in car mode: drive up the slope, then launch off the top.
            const ramp = course.ramps.find(r => !r.used && torch.x >= r.x && torch.x <= r.x + r.w);
            if (ramp && !game.turbo) ramp.used = true; // only the car can use it
            if (ramp && game.turbo && torch.vy >= 0 && torch.y >= GROUND_Y - ramp.h * ((torch.x - ramp.x) / ramp.w) - 3) {
                torch.y = GROUND_Y - ramp.h * ((torch.x - ramp.x) / ramp.w);
                torch.vy = 0; torch.grounded = true;
                if (torch.x >= ramp.x + ramp.w - 2) {
                    ramp.used = true;
                    torch.vy = RAMP_V; torch.grounded = false; sinceGround = COYOTE;
                    // Air time from the ramp top back to the ground, for the flip.
                    const total = (-RAMP_V + Math.sqrt(RAMP_V * RAMP_V + 2 * GRAVITY * ramp.h)) / GRAVITY;
                    flight = { t: 0, total };
                    hooks.onLaunch?.();
                }
            }
            if (flight) flight.t += dt;
            sparkle = Math.max(0, sparkle - dt);

            const prevY = torch.y;
            if (!(ramp && game.turbo && torch.grounded)) {
                torch.vy += GRAVITY * dt;
                torch.y += torch.vy * dt;
            }
            // Raised ground: running into its side bounces him back (like a box). He has to jump up.
            for (const l of course.ledges) {
                if (torch.x + 7 > l.x && torch.x < l.x + 4 && torch.y > GROUND_Y - l.h + 2) {
                    torch.x = l.x - 8;
                    if (knock <= 0) { knock = 0.35; spill(2); }
                }
            }
            // Floating platforms (World 6): land on them from above and ride them as they bob.
            standing = null;
            if (torch.vy >= 0) {
                for (const p of course.platforms) {
                    if (p.gone || torch.x < p.x - 4 || torch.x > p.x + p.w + 4) continue;
                    const py = platY(p);
                    if (torch.y >= py && prevY <= py + 4) { standing = p; break; }
                }
            }
            const floor = floorAt(torch.x);
            const gap = course.gaps.find(g => !g.bridged && torch.x > g.x + 3 && torch.x < g.x + g.w - 3);
            if (standing) {
                torch.y = platY(standing); torch.vy = 0; torch.grounded = true; sinceGround = 0;
                if (flight) { flight = null; sparkle = 0.6; hooks.onLand?.(); }
            } else if (torch.y >= floor) {
                if (!gap && prevY <= floor + 1) {
                    torch.y = floor; torch.vy = 0; torch.grounded = true; sinceGround = 0;
                    if (flight) { flight = null; sparkle = 0.6; hooks.onLand?.(); }
                } else {
                    torch.grounded = false;
                    if (gap) torch.x = Math.min(torch.x, gap.x + gap.w - 4);
                    if (torch.y > VIEW.h + 40) {
                        const g = gap || course.gaps.reduce((a, b) => (Math.abs(b.x - torch.x) < Math.abs(a.x - torch.x) ? b : a));
                        Object.assign(torch, { x: respawnX(g), y: GROUND_Y, vy: 0, grounded: true });
                        blink = 1.2;
                        ready = 0.6;
                        spill(3);
                        // Two falls and Clunk drops a plank over it: jumping never blocks the reading.
                        g.falls = (g.falls || 0) + 1;
                        if (g.falls >= 2) { g.bridged = true; if (g.stone) g.stone.gone = true; }
                    }
                }
            } else if (!(ramp && game.turbo && torch.grounded)) {
                torch.grounded = false;
                sinceGround += dt;
            }

            for (const c of course.crates) {
                const h = c.h || 16;
                if (c.broken || torch.x + 7 <= c.x || torch.x - 7 >= c.x + 16 || torch.y <= GROUND_Y - h) continue;
                if (torch.vy > 0 && prevY <= GROUND_Y - h + 3) {
                    torch.y = GROUND_Y - h; torch.vy = -170; // hop off the top
                } else if (knock <= 0) {
                    // Running into a box bounces him back and spills bolts. It never breaks, even
                    // for the Turbo car: he always has to jump it (parent's request).
                    knock = 0.35;
                    spill(2);
                }
            }

            // Spring pad (World 6): stepping on it launches him up to the sky path.
            if (torch.grounded && !standing && torch.y >= GROUND_Y - 0.5) {
                const sp = course.springs.find(k => torch.x >= k.x && torch.x <= k.x + k.w);
                if (sp) {
                    torch.vy = SPRING_V; torch.grounded = false; sinceGround = COYOTE; jumpBuffer = 0;
                    sp.boing = 0.3;
                    hooks.onSpring?.();
                }
            }
            for (const k of course.springs) if (k.boing) k.boing = Math.max(0, k.boing - dt);

            // Drones (World 6): land on one from above to stomp it (bolts!); walking into it bounces
            // him back like a box. Never a heart.
            for (const d of course.drones) {
                if (!d.alive) continue;
                const dy = droneY(d);
                if (torch.x + 7 <= d.x || torch.x - 7 >= d.x + 16 || torch.y <= dy - 8 || torch.y - 26 >= dy + 8) continue;
                if (torch.vy > 0 && prevY <= dy - 4) {
                    d.alive = false;
                    torch.vy = STOMP_V; torch.grounded = false;
                    game.bolts += STOMP_BOLTS;
                    hooks.onStomp?.(game.bolts);
                } else if (knock <= 0) {
                    knock = 0.35;
                    spill(2);
                }
            }

            // Boulders (World 7): roll at him once he is close; one that rolls into a hole is gone.
            // Landing on top hops him off; a bump from the side smashes it and spills bolts.
            for (const b of course.boulders) {
                if (b.gone) continue;
                if (!b.rolling && b.x - torch.x < BOULDER_NEAR && b.x > torch.x) b.rolling = true;
                if (b.rolling) {
                    b.x -= BOULDER_V * dt;
                    b.spin = (b.spin || 0) + BOULDER_V * dt / 8;
                    if (course.gaps.some(g => !g.bridged && b.x + 8 > g.x && b.x + 8 < g.x + g.w)
                        || course.crates.some(c => b.x < c.x + 16 && b.x + 16 > c.x)
                        || course.ledges.some(l => b.x < l.x + l.w && b.x + 16 > l.x)) { b.gone = true; continue; }
                    if (b.x < torch.x - 200) { b.gone = true; continue; }
                }
                if (torch.x + 7 <= b.x || torch.x - 7 >= b.x + 16 || torch.y <= GROUND_Y - 16) continue;
                if (torch.vy > 0 && prevY <= GROUND_Y - 13) {
                    torch.y = GROUND_Y - 16; torch.vy = -170;
                } else {
                    b.gone = true;
                    if (knock <= 0) knock = 0.35;
                    spill(2);
                    hooks.onBoulder?.();
                }
            }

            for (const b of course.bolts) {
                const reach = game.turbo ? MAGNET : 13;
                if (b.taken || Math.abs(b.x - torch.x) > reach || Math.abs(b.y - (torch.y - 14)) > Math.max(17, reach)) continue;
                b.taken = true;
                game.bolts++;
                hooks.onBolt?.(game.bolts);
            }

            const gate = course.gates[gateI];
            if (gate && !gate.open && torch.x >= gate.x - GATE_STOP) {
                torch.x = gate.x - GATE_STOP;
                if (torch.grounded) { mode = 'gate'; hooks.onGate?.(gateI); }
            }
            if (torch.x >= course.flagX) { mode = 'finish'; hooks.onFinish?.(); }
        },

        render() {
            if (!ctx) return;
            const cam = Math.max(0, torch.x - 90);
            ctx.imageSmoothingEnabled = false;
            // Sky
            T.sky.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, i * 36, VIEW.w, 36); });
            if (T.stars) for (let i = 0; i < 40; i++) {
                ctx.fillStyle = hash(i + Math.floor(time * 2) * 0.01) > 0.15 ? '#e9edf5' : '#59627a';
                ctx.fillRect(Math.floor((hash(i * 9.1) * VIEW.w * 2 - cam * 0.05) % VIEW.w + VIEW.w) % VIEW.w, Math.floor(hash(i * 3.7) * 110), 1, 1);
            }
            // The moon sits below the HUD row (it used to hide behind the progress pips).
            if (T.sun) { ctx.fillStyle = T.sun; ctx.fillRect(300, T.stars ? 52 : 96, 28, 28); }
            if (T.lightning && (flash > 0 || hash(Math.floor(time * 3)) > 0.97)) {
                flash = flash > 0 ? flash - 1 / 60 : 0.12;
                ctx.fillStyle = 'rgba(233,225,255,0.35)'; ctx.fillRect(0, 0, VIEW.w, GROUND_Y);
            }
            if (T.sea) { ctx.fillStyle = '#1d5f78'; ctx.fillRect(0, GROUND_Y - 30, VIEW.w, 30); }
            if (T.pteros) for (let i = 0; i < 3; i++) {
                // Pterosaurs gliding across the sunset, wings flapping.
                const px = Math.floor(((i * 157 + time * (14 + i * 5) - cam * 0.1) % (VIEW.w + 60) + VIEW.w + 60) % (VIEW.w + 60)) - 30;
                const py = 30 + i * 18 + Math.round(Math.sin(time * 1.5 + i) * 4), up = Math.floor(time * 4 + i) % 2;
                ctx.fillStyle = '#3a1c3f';
                ctx.fillRect(px, py, 6, 2); ctx.fillRect(px - 5, py - (up ? 3 : -1), 5, 2); ctx.fillRect(px + 6, py - (up ? 3 : -1), 5, 2); ctx.fillRect(px - 2, py, 2, 1);
            }
            // Far and near silhouettes (parallax)
            layer(cam * 0.2, 46, T.far, 20, 70, T.trees);
            layer(cam * 0.5, 34, T.near, 12, 46, T.trees || T.nearTrees);
            // Ground
            ctx.fillStyle = T.ground; ctx.fillRect(0, GROUND_Y, VIEW.w, VIEW.h - GROUND_Y);
            ctx.fillStyle = T.top; ctx.fillRect(0, GROUND_Y, VIEW.w, 4);
            ctx.fillStyle = T.seam;
            for (let x = -(cam % 16); x < VIEW.w; x += 16) ctx.fillRect(Math.floor(x), GROUND_Y + 4, 1, VIEW.h);
            if (T.bones) {
                // Fossil bones in the sand.
                ctx.fillStyle = '#f2e6c9';
                for (let i = Math.floor(cam / 90); i < (cam + VIEW.w) / 90 + 1; i++) {
                    if (hash(i * 5.7) < 0.5) continue;
                    const bx = Math.floor(i * 90 + hash(i) * 60 - cam), by = GROUND_Y + 14 + Math.floor(hash(i * 2.3) * 22);
                    ctx.fillRect(bx, by, 10, 2); ctx.fillRect(bx - 1, by - 1, 2, 4); ctx.fillRect(bx + 9, by - 1, 2, 4);
                }
            }
            if (T.rails) { ctx.fillStyle = '#8a929c'; ctx.fillRect(0, GROUND_Y + 12, VIEW.w, 2); ctx.fillRect(0, GROUND_Y + 26, VIEW.w, 2); }
            for (const g of course.gaps) {
                const x = Math.floor(g.x - cam);
                if (x > VIEW.w || x + g.w < 0) continue;
                if (g.bridged) { ctx.fillStyle = T.hole; ctx.fillRect(x, GROUND_Y + 3, g.w, VIEW.h); ctx.fillStyle = '#b5793a'; ctx.fillRect(x - 2, GROUND_Y, g.w + 4, 3); continue; }
                ctx.fillStyle = T.hole; ctx.fillRect(x, GROUND_Y, g.w, VIEW.h - GROUND_Y);
                if (T.lava) {
                    // Lava: a dark crust edge and bright bubbles.
                    ctx.fillStyle = '#8c1d0a'; ctx.fillRect(x, GROUND_Y, g.w, 6);
                    ctx.fillStyle = '#ffd23f';
                    for (let k = 0; k < g.w / 10; k++) ctx.fillRect(x + Math.floor(hash(k + g.x) * g.w), GROUND_Y + 10 + Math.floor((hash(k * 3 + g.x) * 30 + time * 6) % 30), 2, 2);
                }
                if (T.tar) {
                    // Tar pit: a glossy black top and slow bubbles.
                    ctx.fillStyle = '#3a2a1c'; ctx.fillRect(x, GROUND_Y + 8, g.w, 2);
                    ctx.fillStyle = '#5a4632';
                    for (let k = 0; k < g.w / 14; k++) {
                        const r = Math.floor((time * 1.5 + hash(k + g.x) * 3) % 3);
                        ctx.fillRect(x + 3 + Math.floor(hash(k * 5 + g.x) * (g.w - 8)), GROUND_Y + 12 - r, 2 + r, 2 + r);
                    }
                }
                ctx.fillStyle = '#f2a65a'; ctx.fillRect(x - 2, GROUND_Y, 2, 4); ctx.fillRect(x + g.w, GROUND_Y, 2, 4);
            }
            for (const k of course.springs) {
                const x = Math.floor(k.x - cam);
                if (x > VIEW.w || x + k.w < 0) continue;
                const squash = k.boing ? 3 : 0;
                ctx.fillStyle = '#9aa5b1';
                for (let i = 0; i < 3; i++) ctx.fillRect(x + 2, GROUND_Y - 3 - i * (3 - squash / 3), 12, 1);
                ctx.fillStyle = '#4fd1ff'; ctx.fillRect(x, GROUND_Y - 12 + squash, k.w, 3);
                ctx.fillStyle = '#1d2433'; ctx.fillRect(x, GROUND_Y - 1, k.w, 1);
            }
            for (const p of course.platforms) {
                const x = Math.floor(p.x - cam);
                if (p.gone || x > VIEW.w || x + p.w < 0) continue;
                const y = Math.floor(platY(p));
                ctx.fillStyle = p.amp ? '#5a4a5a' : '#7d6b7d'; ctx.fillRect(x, y, p.w, 8);
                ctx.fillStyle = p.amp ? '#ff9a3c' : '#4fd1ff'; ctx.fillRect(x, y, p.w, 2);
                ctx.fillStyle = '#2a2029';
                for (let i = 6; i < p.w; i += 12) ctx.fillRect(x + i, y + 3, 2, 3);
                if (!p.amp) { ctx.fillStyle = 'rgba(79,209,255,0.35)'; ctx.fillRect(x + 4, y + 8, p.w - 8, 2); }
            }
            for (const r of course.ramps) {
                const x = Math.floor(r.x - cam);
                if (x > VIEW.w || x + r.w < 0) continue;
                for (let i = 0; i < r.w; i++) {
                    const h = Math.round(r.h * (i / r.w));
                    ctx.fillStyle = Math.floor((i + (GROUND_Y - h)) / 6) % 2 ? '#ffd23f' : '#1d2433';
                    ctx.fillRect(x + i, GROUND_Y - h, 1, h);
                }
                ctx.fillStyle = '#ff7a1a'; ctx.fillRect(x, GROUND_Y - 1, r.w, 2);
                ctx.fillStyle = '#9aa5b1'; ctx.fillRect(x + r.w - 2, GROUND_Y - r.h, 2, r.h);
            }
            for (const l of course.ledges) {
                const x = Math.floor(l.x - cam);
                if (x > VIEW.w || x + l.w < 0) continue;
                ctx.fillStyle = T.ground; ctx.fillRect(x, GROUND_Y - l.h, l.w, l.h);
                ctx.fillStyle = T.top; ctx.fillRect(x, GROUND_Y - l.h, l.w, 4);
                ctx.fillStyle = T.seam;
                for (let i = 0; i < l.w; i += 16) ctx.fillRect(x + i, GROUND_Y - l.h + 4, 1, l.h - 4);
                ctx.fillRect(x, GROUND_Y - l.h, 2, l.h); ctx.fillRect(x + l.w - 2, GROUND_Y - l.h, 2, l.h);
            }
            for (const c of course.crates) {
                const x = Math.floor(c.x - cam);
                if (c.broken || x > VIEW.w || x < -16) continue;
                for (let k = 0; k < (c.h || 16) / 16; k++) box(x, GROUND_Y - 16 * (k + 1));
            }
            for (const d of course.drones) {
                const x = Math.floor(d.x - cam);
                if (!d.alive || x > VIEW.w || x < -16) continue;
                const y = Math.floor(droneY(d));
                ctx.fillStyle = '#9aa5b1'; ctx.fillRect(x - 2, y - 10, 20, 2);              // rotor
                ctx.fillRect(x + 7, y - 8, 2, 2);
                ctx.fillStyle = '#3b2170'; ctx.fillRect(x, y - 6, 16, 12);                 // body
                ctx.fillStyle = '#e9edf5'; ctx.fillRect(x + 3, y - 3, 10, 5);
                ctx.fillStyle = '#ff3b3b'; ctx.fillRect(x + 6 + Math.round(Math.sin(time * 4) * 2), y - 2, 3, 3); // eye
            }
            for (const b of course.boulders) {
                const x = Math.floor(b.x - cam);
                if (b.gone || x > VIEW.w || x < -16) continue;
                // A round boulder with a crack that turns as it rolls.
                ctx.fillStyle = '#2e2620'; ctx.fillRect(x + 2, GROUND_Y - 17, 12, 17); ctx.fillRect(x - 1, GROUND_Y - 14, 18, 12); ctx.fillRect(x, GROUND_Y - 16, 16, 16);
                ctx.fillStyle = '#a9a196'; ctx.fillRect(x + 3, GROUND_Y - 16, 10, 15); ctx.fillRect(x, GROUND_Y - 13, 16, 10); ctx.fillRect(x + 1, GROUND_Y - 15, 14, 13);
                ctx.fillStyle = '#d8d2c6'; ctx.fillRect(x + 3, GROUND_Y - 14, 5, 3);
                ctx.fillStyle = '#3e3128';
                const a = b.spin || 0;
                for (let k = 0; k < 4; k++) ctx.fillRect(x + 7 + Math.round(Math.cos(a + k * 0.5) * k * 1.6), GROUND_Y - 8 + Math.round(Math.sin(a + k * 0.5) * k * 1.6), 2, 2);
            }
            for (const b of course.bolts) {
                const x = Math.floor(b.x - cam);
                if (b.taken || x > VIEW.w || x < -8) continue;
                const y = Math.floor(b.y + Math.sin(time * 5 + b.x) * 2);
                ctx.fillStyle = '#ffd23f'; ctx.fillRect(x - 4, y - 2, 8, 5); ctx.fillRect(x - 2, y - 4, 5, 9);
                ctx.fillStyle = '#b8860b'; ctx.fillRect(x - 1, y - 1, 3, 3);
            }
            if (course.checkpointX !== null) flag(course.checkpointX - cam, 30, '#4fd1ff');
            flag(course.flagX - cam + 10, 56, '#7CFC8A');
            course.gates.forEach(g => {
                const x = Math.floor(g.x - cam);
                if (x > VIEW.w + 20 || x < -30) return;
                g.lift = Math.min(boss ? 200 : 64, (g.lift || 0) + (g.open ? (boss ? 5 : 3) : 0));
                if (boss) {
                    // Boss stage: the drone drops a spiky scrap ball; the right word zaps it back up.
                    const y = GROUND_Y - 14 - g.lift;
                    if (y < -20) return;
                    const fire = boss.look === 'dragon'; // Scorch drops fireballs
                    const rock = boss.look === 'ptero'; // Skyjaw drops rocks
                    ctx.fillStyle = fire ? '#c0392b' : rock ? '#6e5a48' : '#3b2170'; ctx.fillRect(x, y - 12, 18, 18);
                    ctx.fillStyle = fire ? '#ff9a3c' : rock ? '#9a836b' : '#9aa5b1';
                    ctx.fillRect(x + 7, y - 18, 4, 6); ctx.fillRect(x + 7, y + 6, 4, 6); ctx.fillRect(x - 6, y - 5, 6, 4); ctx.fillRect(x + 18, y - 5, 6, 4);
                    ctx.fillStyle = g.open ? '#7CFC8A' : '#ff3b3b'; ctx.fillRect(x + 6, y - 6, 6, 6);
                    return;
                }
                ctx.fillStyle = '#59627a'; ctx.fillRect(x - 3, GROUND_Y - 80, 4, 80); ctx.fillRect(x + 15, GROUND_Y - 80, 4, 80);
                ctx.fillRect(x - 3, GROUND_Y - 84, 22, 6);
                ctx.fillStyle = g.open ? '#7CFC8A' : '#ff5d5d'; ctx.fillRect(x + 5, GROUND_Y - 83, 6, 4);
                const top = GROUND_Y - 74 - g.lift, h = 74 - Math.max(0, g.lift - 10);
                ctx.fillStyle = '#aab3c5'; ctx.fillRect(x + 1, top, 14, h);
                ctx.fillStyle = '#ffd23f';
                for (let y = top + 6; y < top + h - 4; y += 12) ctx.fillRect(x + 1, y, 14, 4);
                ctx.fillStyle = '#59627a'; ctx.fillRect(x + 1, top, 14, 2);
            });
            if (boss && game.bossHp > 0) {
                bossHit.t = Math.max(0, bossHit.t - 1 / 60);
                // Later phases move faster and further (Scorch, World 6).
                const ph = game.bossPhase, sp = 1 + (ph - 1) * 0.6, reach = 18 + (ph - 1) * 14;
                const bx = 296 + Math.round(Math.sin(time * 1.3 * sp) * reach), by = 28 + Math.round(Math.sin(time * 2.1 * sp) * 6);
                const look = BOSS_LOOKS[boss.look];
                const map = look ? look.map : BOSS;
                const colors = look ? look.phases[Math.min(ph, look.phases.length) - 1] : BOSS_COLORS;
                if (!(bossHit.t > 0 && Math.floor(time * 20) % 2)) {
                    map.forEach((row, r) => { for (let c = 0; c < row.length; c++) {
                        const col = colors[row[c]]; if (!col) continue;
                        ctx.fillStyle = col; ctx.fillRect(bx + c * 3, by + r * 3, 3, 3);
                    } });
                }
                if (boss.look === 'dragon' && ph > 1) {
                    // Puffs of flame from the snout, more in phase 3.
                    ctx.fillStyle = ph > 2 ? '#7fd4ff' : '#ff7a1a';
                    for (let k = 0; k < ph * 2; k++) ctx.fillRect(bx + 27 + Math.floor(hash(k + Math.floor(time * 12)) * 8) - 4, by + 30 + k * 2, 2, 2);
                }
            }
            if (T.embers) {
                ctx.fillStyle = 'rgba(255,170,60,0.8)';
                for (let i = 0; i < 30; i++) {
                    const ex = (hash(i * 4.1) * VIEW.w - cam * 0.3 + Math.sin(time + i) * 6) % VIEW.w, ey = VIEW.h - (hash(i * 7.3) * VIEW.h + time * 22) % VIEW.h;
                    ctx.fillRect(Math.floor((ex + VIEW.w) % VIEW.w), Math.floor(ey), 1, 1);
                }
            }
            if (T.rain) {
                ctx.fillStyle = 'rgba(200,215,235,0.55)';
                for (let i = 0; i < 70; i++) {
                    const rx = (hash(i * 5.3) * VIEW.w + time * 60 - cam * 0.8) % VIEW.w, ry = (hash(i * 2.9) * VIEW.h + time * 260) % VIEW.h;
                    ctx.fillRect(Math.floor((rx + VIEW.w) % VIEW.w), Math.floor(ry), 1, 5);
                }
            }
            // Torch
            if (game.plane) {
                const x = Math.floor(torch.x - cam - 20), y = Math.floor(torch.y - 18);
                // Jet flame and a vapour trail.
                for (let k = 0; k < 3; k++) {
                    const len = 8 + Math.floor(hash(Math.floor(time * 30) + k) * 12);
                    ctx.fillStyle = k === 1 ? '#ffd23f' : '#ff7a1a';
                    ctx.fillRect(x - len, y + 6 + k * 2, len, 2);
                }
                ctx.fillStyle = 'rgba(255,255,255,0.35)';
                for (let k = 1; k < 6; k++) ctx.fillRect(x - 20 - k * 14, y + 8 + Math.round(Math.sin(time * 6 + k) * 2), 10, 2);
                drawSprite(ctx, PLANE, x, y);
                if (planeT < 0.6) {
                    // The transform: a burst of sparks.
                    ctx.fillStyle = '#ffd23f';
                    for (let k = 0; k < 10; k++) {
                        const ang = (k / 10) * Math.PI * 2, d = 6 + planeT * 60;
                        ctx.fillRect(Math.floor(x + 20 + Math.cos(ang) * d), Math.floor(y + 9 + Math.sin(ang) * d * 0.7), 2, 2);
                    }
                }
            } else if (game.turbo && (blink <= 0 || Math.floor(time * 12) % 2)) {
                const x = Math.floor(torch.x - cam - 16), y = Math.floor(torch.y - 18);
                // Flame trail.
                for (let k = 0; k < 3; k++) {
                    const len = 6 + Math.floor(hash(Math.floor(time * 30) + k) * 10);
                    ctx.fillStyle = k === 1 ? '#ffd23f' : '#ff7a1a';
                    ctx.fillRect(x - len, y + 6 + k * 3, len, 2);
                }
                if (flight && flips) {
                    // A full flip in the air off the ramp.
                    const a = -Math.PI * 2 * Math.min(1, flight.t / flight.total);
                    ctx.save();
                    ctx.translate(x + 16, y + 9);
                    ctx.rotate(a);
                    drawSprite(ctx, CAR, -16, -9);
                    ctx.restore();
                } else {
                    drawSprite(ctx, CAR, x, y);
                }
                if (sparkle > 0) {
                    ctx.fillStyle = '#ffd23f';
                    for (let k = 0; k < 8; k++) {
                        const ang = (k / 8) * Math.PI * 2, d = 10 + (0.6 - sparkle) * 50;
                        ctx.fillRect(Math.floor(x + 16 + Math.cos(ang) * d), Math.floor(y + 9 + Math.sin(ang) * d * 0.6), 2, 2);
                    }
                }
            } else if (blink <= 0 || Math.floor(time * 12) % 2) {
                const legs = !torch.grounded ? LEGS.jump : mode !== 'run' ? LEGS.stand : Math.floor(time * 10) % 2 ? LEGS.runA : LEGS.runB;
                drawSprite(ctx, [...BODY, ...legs], Math.floor(torch.x - cam - 12), Math.floor(torch.y - 32));
            }
        },

        start() {
            const loop = now => {
                const dt = Math.min(0.05, (now - last) / 1000 || 0);
                last = now;
                // Fixed small steps keep the physics the same on slow phones.
                for (let left = dt; left > 0; left -= 1 / 120) game.step(Math.min(left, 1 / 120));
                game.render();
                raf = requestAnimationFrame(loop);
            };
            last = typeof performance !== 'undefined' ? performance.now() : 0;
            raf = requestAnimationFrame(loop);
        },

        stop() { if (raf !== null) cancelAnimationFrame(raf); raf = null; }
    };

    function spill(n) {
        const lost = Math.min(n, game.bolts);
        game.bolts -= lost;
        hooks.onBump?.(lost);
    }

    // Where Torch comes back after a fall: well back from the hole (about 3 cm on a phone),
    // but never behind the previous obstacle or an opened gate.
    function respawnX(g) {
        let x = g.x - RESPAWN_BACK;
        for (const o of [...course.gaps, ...course.crates, ...course.ledges, ...course.drones, ...course.springs, ...course.boulders.filter(b => !b.rolling)]) {
            const end = o.x + (o.w || 16);
            if (o !== g && end < g.x && end + 24 > x) x = end + 24;
        }
        for (const gt of course.gates) if (gt.x < g.x && gt.x + 10 > x) x = gt.x + 10;
        return Math.max(60, Math.min(x, g.x - 40));
    }

    function box(x, y) {
        ctx.fillStyle = T.crate[0]; ctx.fillRect(x, y, 16, 16);
        ctx.fillStyle = T.crate[1];
        if (T.drums) { for (let k = 3; k < 16; k += 5) ctx.fillRect(x, y + k, 16, 2); return; }
        ctx.fillRect(x, y, 16, 2); ctx.fillRect(x, y + 14, 16, 2);
        ctx.fillRect(x, y, 2, 16); ctx.fillRect(x + 14, y, 2, 16);
        for (let i = 0; i < 10; i++) { ctx.fillRect(x + 3 + i, y + 3 + i, 1, 1); ctx.fillRect(x + 12 - i, y + 3 + i, 1, 1); }
    }

    function layer(offset, step, color, minH, maxH, trees) {
        ctx.fillStyle = color;
        const first = Math.floor(offset / step);
        for (let i = first - 1; i < first + VIEW.w / step + 2; i++) {
            const h = minH + hash(i * 3.1 + step) * (maxH - minH);
            const w = step * (0.5 + hash(i * 7.7) * 0.6);
            if (trees) {
                const x0 = Math.floor(i * step - offset);
                ctx.fillRect(x0 + Math.floor(w / 2) - 2, Math.floor(GROUND_Y - h * 0.4), 4, Math.ceil(h * 0.4));
                ctx.fillRect(x0, Math.floor(GROUND_Y - h), Math.ceil(w), Math.ceil(h * 0.65));
                continue;
            }
            ctx.fillRect(Math.floor(i * step - offset), Math.floor(GROUND_Y - h), Math.ceil(w), Math.ceil(h));
            if (hash(i * 13.3 + step) > 0.8) ctx.fillRect(Math.floor(i * step - offset + w / 2), Math.floor(GROUND_Y - h - 14), 2, 14);
        }
    }

    function flag(sx, height, color) {
        const x = Math.floor(sx);
        if (x > VIEW.w + 20 || x < -30) return;
        ctx.fillStyle = '#e9edf5'; ctx.fillRect(x, GROUND_Y - height, 2, height);
        ctx.fillStyle = color; ctx.fillRect(x + 2, GROUND_Y - height, 16, 10);
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x + 2, GROUND_Y - height + 7, 16, 3);
    }

    return game;
}
