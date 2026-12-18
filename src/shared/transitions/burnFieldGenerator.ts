/**
 * Procedural Organic Burn & Cellular Ash Field Generator
 * Generates deterministic multi-octave FBM noise and cellular Voronoi shatter grids
 * to paint hardware-accelerated 60fps live DOM masks and synchronized ember/soot overlays.
 */

export const MASK_WIDTH = 192;
export const MASK_HEIGHT = 108;

function hash2D(ix: number, iy: number, seed: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function valueNoise2D(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);

  const a = hash2D(ix, iy, seed);
  const b = hash2D(ix + 1, iy, seed);
  const c = hash2D(ix, iy + 1, seed);
  const d = hash2D(ix + 1, iy + 1, seed);

  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

export function fbm2D(x: number, y: number, seed = 115): number {
  let value = 0;
  let amp = 0.54;
  let freq = 1;
  for (let i = 0; i < 4; i++) {
    value += amp * valueNoise2D(x * freq, y * freq, seed + i * 19);
    freq *= 2.05;
    amp *= 0.48;
  }
  return value;
}

/**
 * Cellular fracture field for Skeleton -> Human ash disintegration
 */
function cellularNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  let minDist = 99;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const cx = ix + dx + hash2D(ix + dx, iy + dy, seed);
      const cy = iy + dy + hash2D(ix + dx, iy + dy, seed + 53);
      const d = Math.hypot(x - cx, y - cy);
      if (d < minDist) minDist = d;
    }
  }
  return Math.min(1, minDist);
}

export interface BurnFieldData {
  orderMap: Float32Array;
  noiseMap: Float32Array;
  width: number;
  height: number;
  kind: 'burn' | 'ash-dissolve';
}

/**
 * Precomputes the spatial burn/shatter threshold grid (0..1) around a deliberate focal point.
 * Runs once at transition ignition in < 3ms.
 */
export function buildBurnField(
  originX: number,
  originY: number,
  kind: 'burn' | 'ash-dissolve',
  seed = 115
): BurnFieldData {
  const total = MASK_WIDTH * MASK_HEIGHT;
  const orderMap = new Float32Array(total);
  const noiseMap = new Float32Array(total);

  // Compute true maximum distance from origin to farthest viewport corner for full clearance
  const corners = [
    [0, 0],
    [1, 0],
    [0, 1],
    [1, 1],
  ];
  const aspect = MASK_WIDTH / MASK_HEIGHT;
  let maxDist = 0.01;
  for (const [cx, cy] of corners) {
    const d = Math.hypot((cx - originX) * aspect, cy - originY);
    if (d > maxDist) maxDist = d;
  }

  // Secondary ahead-of-front ember perforations for organic jagged parchment fire
  const hotspots = [
    {
      x: Math.min(0.88, Math.max(0.12, originX + 0.22)),
      y: Math.min(0.82, Math.max(0.18, originY + 0.16)),
      bias: 0.22,
    },
    {
      x: Math.min(0.88, Math.max(0.12, originX - 0.24)),
      y: Math.min(0.82, Math.max(0.18, originY - 0.12)),
      bias: 0.28,
    },
    {
      x: 0.68,
      y: 0.42,
      bias: 0.3,
    },
  ];

  for (let y = 0; y < MASK_HEIGHT; y++) {
    const ny = y / (MASK_HEIGHT - 1);
    for (let x = 0; x < MASK_WIDTH; x++) {
      const nx = x / (MASK_WIDTH - 1);
      const idx = y * MASK_WIDTH + x;

      if (kind === 'burn') {
        const dist = Math.hypot((nx - originX) * aspect, ny - originY) / maxDist;
        const nMacro = fbm2D(nx * 5.2, ny * 3.4, seed);
        const nMicro = fbm2D(nx * 14.5 + 3.1, ny * 9.5 + 1.7, seed + 7);
        const organic = nMacro * 0.72 + nMicro * 0.28;
        noiseMap[idx] = organic;

        // Satellite ember holes ignite slightly earlier inside irregular valleys
        let hotspotPull = 0;
        for (const h of hotspots) {
          const hd = Math.hypot((nx - h.x) * aspect, ny - h.y);
          if (hd < 0.28) {
            hotspotPull = Math.max(hotspotPull, (1 - hd / 0.28) * h.bias * nMacro);
          }
        }

        // Normalize into smooth 0..1 wave with strong organic distortion (never a plain circle)
        const raw = dist * 0.72 + organic * 0.44 - 0.16 - hotspotPull;
        orderMap[idx] = Math.min(0.995, Math.max(0.005, raw));
      } else {
        // Ash disintegration: vertical wind drift from dark obsidian edges & cellular shards
        const cell = cellularNoise(nx * 11.5, ny * 7.2, seed + 29);
        const windDrift = fbm2D(nx * 4.5 + ny * 1.4, ny * 4.0, seed + 91);
        noiseMap[idx] = windDrift;

        const verticalShatter = (1 - ny) * 0.26 + Math.abs(nx - originX) * 0.18;
        const raw = cell * 0.45 + windDrift * 0.42 + verticalShatter;
        orderMap[idx] = Math.min(0.995, Math.max(0.005, raw));
      }
    }
  }

  return {
    orderMap,
    noiseMap,
    width: MASK_WIDTH,
    height: MASK_HEIGHT,
    kind,
  };
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / Math.max(0.0001, edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Renders both:
 * 1) `maskImageData`: alpha mask for CSS `maskImage` on top Human/Skeleton DOM layer (white=keep, alpha0=revealed hole)
 * 2) `edgeImageData`: charred soot + molten crimson + glowing orange ember rim (burn) OR bone ash shimmer rim (ash-dissolve)
 */
export function paintBurnFrame(
  field: BurnFieldData,
  progress: number,
  maskData: Uint8ClampedArray,
  edgeData: Uint8ClampedArray | null
): void {
  const { orderMap, noiseMap, kind } = field;
  const total = orderMap.length;

  // Expand sweep slightly past [0..1] so p=0 is 100% intact and p=1 is 100% cleared
  const front = -0.09 + progress * 1.18;
  const edgeWidth = kind === 'burn' ? 0.085 : 0.11;

  for (let i = 0; i < total; i++) {
    const o = orderMap[i];
    const n = noiseMap[i];
    const p4 = i * 4;

    // 1.0 = top layer still opaque; 0.0 = hole carved open revealing bottom layer!
    const keepAlpha = smoothstep(front - 0.02, front + 0.035, o);

    maskData[p4] = 255;
    maskData[p4 + 1] = 255;
    maskData[p4 + 2] = 255;
    maskData[p4 + 3] = Math.round(keepAlpha * 255);

    if (!edgeData) continue;

    // Distance right along active front boundary (2D fallback path only)
    const delta = o - front;
    if (kind === 'burn') {
      if (delta >= -0.045 && delta <= edgeWidth + 0.05) {
        // Inner scorched paper + molten crimson + bright orange-ember lip
        const emberBand = 1 - smoothstep(0.0, 0.055, Math.abs(delta - 0.01));
        const charBand = smoothstep(-0.01, 0.035, delta) * (1 - smoothstep(0.035, edgeWidth + 0.045, delta));

        const heat = emberBand * (0.65 + 0.55 * n);
        const soot = charBand * 0.92;

        // Blend: soot (#140707) -> dried blood (#7A1E20) -> hot crimson ember (#D9381E / #FF7A38)
        const r = Math.min(255, Math.round(22 * soot + 135 * emberBand + 120 * heat * heat));
        const g = Math.min(255, Math.round(8 * soot + 26 * emberBand + 88 * heat * heat));
        const b = Math.min(255, Math.round(8 * soot + 24 * emberBand + 28 * heat));
        const a = clamp01(Math.max(soot * 0.88, heat * 0.98));

        edgeData[p4] = r;
        edgeData[p4 + 1] = g;
        edgeData[p4 + 2] = b;
        edgeData[p4 + 3] = Math.round(a * 255);
      } else {
        edgeData[p4 + 3] = 0;
      }
    } else {
      // Reverse Transition: Ash & Bone Fracture Dissolve (cool charcoal/bone dust + faint dried rose gleam)
      if (delta >= -0.05 && delta <= edgeWidth + 0.04) {
        const ashBand = 1 - smoothstep(0.0, 0.07, Math.abs(delta - 0.015));
        const glint = ashBand * (0.55 + 0.45 * n);

        edgeData[p4] = Math.round(185 * glint + 30 * (1 - glint)); // Bone ash (#C9B6A4 / crimson dust)
        edgeData[p4 + 1] = Math.round(132 * glint + 15 * (1 - glint));
        edgeData[p4 + 2] = Math.round(122 * glint + 18 * (1 - glint));
        edgeData[p4 + 3] = Math.round(clamp01(ashBand * 0.82) * 255);
      } else {
        edgeData[p4 + 3] = 0;
      }
    }
  }
}
