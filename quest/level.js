// Torch Quest course generator: where the gaps, crates, bolts and gates are.
// Units are canvas pixels in the 400×225 view (see runner.js).
export const GROUND_Y = 180;

export function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
        a = (a + 0x6D2B79F5) >>> 0;
        let t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// obstacles (per world, see WORLDS in content.js; one new thing per world):
//   gapW    [min, max] hole width           tall    chance a box is a double stack
//   crates  share of features that are boxes (default 0.3; World 3 has more boxes)
//   combos  chance a hole is followed closely by a box (World 4)
//   ledges  chance of a stretch of raised ground to jump up onto (World 5)
//   World 6 adds three things at once (it is the most intricate world):
//   springs chance of a spring pad that launches him up to a sky path: three floating platforms
//           with bolts. Jump from platform to platform to keep the bolts coming; dropping off is safe.
//   chasms  chance of a lava chasm too wide to jump, with a floating stone that bobs in the middle:
//           hop onto the stone, then off it. Two falls and Clunk lays a plank, like any hole.
//   drones  chance a box is a little hovering drone instead: stomp it from above for bolts, or
//           jump over it. Running into it bounces him back, like a box.
//   boulders (World 7) chance a box is a boulder instead: once he is close it rolls towards him,
//           so the jump comes a little sooner. A bump smashes it and spills bolts, like a box.
export const LEDGE_H = 20;
export const SKY_H = 64;         // height of the sky path above the floor
export const SKY_W = 90, SKY_GAP = 34;
export const CHASM_W = 120, STONE_X = 28, STONE_W = 64, STONE_BOB = 6;
export const DRONE_Y = GROUND_Y - 18;
export const COMBO_GAP = 140; // space between a combo's hole and its box: room to land and jump again

export function buildCourse(seed, gateCount = 8, checkpointAfter = 4, obstacles = {}) {
    const [gapMin, gapMax] = obstacles.gapW || [30, 30];
    const tall = obstacles.tall || 0;
    const crateShare = obstacles.crates ?? 0.3;
    const gapShare = crateShare > 0.3 ? 0.25 : 0.3;
    const rng = mulberry32(seed);
    const gaps = [], crates = [], bolts = [], gates = [], ledges = [], springs = [], platforms = [], drones = [], boulders = [];
    const bolt = (x, y) => bolts.push({ x, y, taken: false });
    let x = 240;
    let checkpointX = null;
    for (let g = 0; g < gateCount; g++) {
        const features = 3 + (rng() < 0.5 ? 1 : 0);
        for (let f = 0; f < features; f++) {
            x += 150 + rng() * 70;
            if (obstacles.springs && rng() < obstacles.springs) {
                // Spring → sky path. The floor under the path is kept clear, so dropping off is safe.
                springs.push({ x, w: 16 });
                let px = x + 40;
                for (let k = 0; k < 3; k++) {
                    platforms.push({ x: px, y: GROUND_Y - SKY_H, w: SKY_W, amp: 0 });
                    for (let i = 12; i < SKY_W - 6; i += 18) bolt(px + i, GROUND_Y - SKY_H - 12);
                    px += SKY_W + SKY_GAP;
                }
                x = px;
                continue;
            }
            if (obstacles.chasms && rng() < obstacles.chasms) {
                // Lava chasm with one bobbing stone: two short hops instead of one long one.
                const stone = { x: x + STONE_X, y: GROUND_Y - STONE_BOB, w: STONE_W, amp: STONE_BOB, period: 2.2, phase: rng() * Math.PI * 2 };
                platforms.push(stone);
                gaps.push({ x, w: CHASM_W, chasm: true, stone });
                bolt(stone.x + STONE_W / 2, GROUND_Y - 40);
                x += CHASM_W;
                continue;
            }
            if (obstacles.ledges && rng() < obstacles.ledges) {
                // Raised ground: jump up onto it, run along, drop off the end.
                const w = Math.round(70 + rng() * 60);
                ledges.push({ x, w, h: LEDGE_H });
                for (let i = 12; i < w - 8; i += 20) bolt(x + i, GROUND_Y - LEDGE_H - 12);
                x += w;
                continue;
            }
            const r = rng();
            if (r < gapShare) {
                const w = Math.round(gapMin + rng() * (gapMax - gapMin));
                gaps.push({ x, w });
                bolt(x - 4, GROUND_Y - 34); bolt(x + w / 2, GROUND_Y - 46); bolt(x + w + 4, GROUND_Y - 34);
                x += w;
                if (obstacles.combos && rng() < obstacles.combos) {
                    // Combo: land, then jump again straight away.
                    x += COMBO_GAP;
                    crates.push({ x, h: 16 });
                    bolt(x + 8, GROUND_Y - 46);
                    x += 16;
                }
            } else if (r < gapShare + crateShare && obstacles.drones && rng() < obstacles.drones) {
                drones.push({ x, y: DRONE_Y, alive: true });
                bolt(x + 8, DRONE_Y - 30);
                x += 16;
            } else if (r < gapShare + crateShare && obstacles.boulders && rng() < obstacles.boulders) {
                boulders.push({ x, x0: x, rolling: false, gone: false });
                bolt(x + 8, GROUND_Y - 46);
                x += 16;
            } else if (r < gapShare + crateShare) {
                const h = rng() < tall ? 32 : 16;
                crates.push({ x, h });
                bolt(x + 8, GROUND_Y - h - 30);
                x += 16;
            } else if (r < 0.8) {
                for (let i = 0; i < 4; i++) bolt(x + i * 18, GROUND_Y - 10);
                x += 72;
            } else {
                for (let i = 0; i < 3; i++) bolt(x + i * 18, GROUND_Y - 42);
                x += 54;
            }
        }
        x += 190; // flat run-up so he is on the ground when the gate arrives
        gates.push({ x, open: false });
        x += 60;
        if (g + 1 === checkpointAfter) { checkpointX = x + 40; x += 80; }
    }
    const flagX = x + 160;
    return { gaps, crates, bolts, gates, ledges, springs, platforms, drones, boulders, checkpointX, flagX, length: flagX + 240 };
}
