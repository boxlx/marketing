// Seeded generators for the pixel art. They run at build time, so the page ships
// plain markup and every build draws the same picture.

export function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Cell = 'up' | 'agent' | 'snap' | 'you' | 'off';

/** A week of a box: mostly up, a restore point before every agent run, some sessions. */
export function activity(cols: number, rows: number, seed = 7, withYou = false): Cell[][] {
  const rand = rng(seed);
  const grid: Cell[][] = Array.from({ length: rows }, () => Array<Cell>(cols).fill('up'));
  for (let r = 0; r < rows; r++) {
    let c = Math.floor(rand() * 4);
    while (c < cols) {
      const roll = rand();
      if (roll < 0.3) {
        const len = 1 + Math.floor(rand() * 4);
        grid[r][c] = 'snap';
        for (let k = 1; k <= len && c + k < cols; k++) grid[r][c + k] = 'agent';
        c += len + 3 + Math.floor(rand() * 6);
      } else if (withYou && roll < 0.42) {
        const len = 1 + Math.floor(rand() * 3);
        for (let k = 0; k < len && c + k < cols; k++) grid[r][c + k] = 'you';
        c += len + 2;
      } else {
        if (rand() < 0.25) grid[r][c] = 'off';
        c += 1 + Math.floor(rand() * 3);
      }
    }
  }
  return grid;
}

/** Footer skyline: buildings of stacked boxes. Returns a colour per cell, row by row. */
export function skyline(cols: number, rows: number, seed = 42): (string | null)[] {
  const rand = rng(seed);
  const height = Array(cols).fill(0), ghost = Array(cols).fill(0);
  let c = 0;
  while (c < cols) {
    const w = 2 + Math.floor(rand() * 3), h = 3 + Math.floor(rand() * 7);
    for (let k = 0; k < w && c + k < cols; k++) { height[c + k] = h; ghost[c + k] = h + 1 + Math.floor(rand() * 3); }
    c += w;
    const gap = 1 + Math.floor(rand() * 3), low = 1 + Math.floor(rand() * 3);
    for (let k = 0; k < gap && c + k < cols; k++) { height[c + k] = low; ghost[c + k] = low + Math.floor(rand() * 4); }
    c += gap;
  }
  const out: (string | null)[] = [];
  for (let r = 0; r < rows; r++) for (let x = 0; x < cols; x++) {
    const fromBottom = rows - r;
    if (fromBottom <= height[x]) {
      const roof = fromBottom === height[x];
      out.push(roof ? '#ececec' : rand() < 0.07 ? '#ececec' : rand() < 0.25 ? 'var(--orange-hi)' : 'var(--orange-lo)');
    } else if (fromBottom <= Math.min(ghost[x], rows)) out.push('#2a2a2a');
    else out.push(null);
  }
  return out;
}

/** White cells fading left to right, for the primary button's tail. */
export function dissolve(seed = 11, rows = 8, cols = 5): number[] {
  const rand = rng(seed);
  const out: number[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++)
    out.push(rand() < 0.55 ? [0.07, 0.13, 0.2][Math.floor(rand() * 3)] * (1 - c / 8) : 0);
  return out;
}
