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
export const LEDGE_H = 20;
export const COMBO_GAP = 140; // space between a combo's hole and its box: room to land and jump again

export function buildCourse(seed, gateCount = 8, checkpointAfter = 4, obstacles = {}) {
    const [gapMin, gapMax] = obstacles.gapW || [30, 30];
    const tall = obstacles.tall || 0;
    const crateShare = obstacles.crates ?? 0.3;
    const gapShare = crateShare > 0.3 ? 0.25 : 0.3;
    const rng = mulberry32(seed);
    const gaps = [], crates = [], bolts = [], gates = [], ledges = [];
    const bolt = (x, y) => bolts.push({ x, y, taken: false });
    let x = 240;
    let checkpointX = null;
    for (let g = 0; g < gateCount; g++) {
        const features = 3 + (rng() < 0.5 ? 1 : 0);
        for (let f = 0; f < features; f++) {
            x += 150 + rng() * 70;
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
    return { gaps, crates, bolts, gates, ledges, checkpointX, flagX, length: flagX + 240 };
}
