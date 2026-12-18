import * as THREE from 'three';
import type { LoadedCrownParts, LoadedSkullParts } from '../assets/assetSpec';
import {
  EDGE_CLASS,
  NODE_ROLE,
  NODE_SIZE_COSMOS,
  REGION_ID,
  type EdgeClassCode,
  type NodeRole,
  type ObservatoryDensityProfile,
  type RegionCode,
} from './config';
import { makeRng, pickIndex, range, rangeInt, type Rng } from './random';

export interface NeuralNode {
  position: THREE.Vector3;
  normal: THREE.Vector3;
  layer: number;
  phase: number;
  size: number;
  region: RegionCode;
  role: NodeRole;
  isCrown: boolean;
}

/** [nodeA, nodeB, edgeClass (0 = Fine Filament, 1 = Structural Pathway, 2 = Active Conduit)] */
export type Connection = [number, number, EdgeClassCode];
export type Adjacency = number[][];

export interface NeuralCloud {
  nodes: NeuralNode[];
  connections: Connection[];
  adjacency: Adjacency;
  regionSeeds: Record<RegionCode, number[]>;
  eyeRimSeeds: number[];
}

export const UNREACHABLE = 9999;

// =============================================================================
// ZERO-ALLOCATION 3D SPATIAL HASH
// =============================================================================

export class SpatialHash {
  private readonly cells = new Map<number, number[]>();
  private readonly cellSize: number;

  constructor(cellSize: number) {
    this.cellSize = Math.max(cellSize, 1e-4);
  }

  private static key(ix: number, iy: number, iz: number): number {
    return ((ix + 512) * 1048576) + ((iy + 512) * 1024) + (iz + 512);
  }

  private coord(value: number): number {
    return Math.floor(value / this.cellSize);
  }

  insert(index: number, position: THREE.Vector3): void {
    const k = SpatialHash.key(
      this.coord(position.x),
      this.coord(position.y),
      this.coord(position.z)
    );
    const bucket = this.cells.get(k);
    if (bucket) bucket.push(index);
    else this.cells.set(k, [index]);
  }

  neighboursInto(position: THREE.Vector3, out: number[]): number[] {
    out.length = 0;
    const cx = this.coord(position.x);
    const cy = this.coord(position.y);
    const cz = this.coord(position.z);

    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          const bucket = this.cells.get(SpatialHash.key(cx + dx, cy + dy, cz + dz));
          if (bucket) {
            for (let i = 0; i < bucket.length; i++) {
              out.push(bucket[i]);
            }
          }
        }
      }
    }
    return out;
  }
}

// =============================================================================
// ANATOMICAL LANDMARK CLASSIFIERS & CAVITY GUARDS
// =============================================================================

function isInsideOrbitalFunnel(p: THREE.Vector3): boolean {
  if (p.z < 0.08 || p.z > 0.80) return false;
  const ax = Math.abs(p.x) - 0.275;
  const ay = p.y - 0.125;
  const t = Math.max(0, Math.min(1, (0.76 - p.z) / 0.68));
  const rx = 0.168 * (1 - t * 0.45);
  const ry = 0.146 * (1 - t * 0.45);
  return (ax * ax) / (rx * rx) + (ay * ay) / (ry * ry) < 0.94;
}

function isNearOrbitalRim(p: THREE.Vector3): boolean {
  if (p.z < 0.36 || p.z > 0.78) return false;
  const ax = Math.abs(p.x) - 0.275;
  const ay = p.y - 0.125;
  const d = Math.hypot(ax / 0.185, ay / 0.162);
  return d >= 0.92 && d <= 1.38;
}

function isInsideNasalAperture(p: THREE.Vector3): boolean {
  if (p.z < 0.16 || p.z > 0.80) return false;
  if (p.y < -0.25 || p.y > 0.05) return false;
  return Math.abs(p.x) < 0.115;
}

function isNearNasalRim(p: THREE.Vector3): boolean {
  if (p.z < 0.44 || p.z > 0.82) return false;
  if (p.y < -0.28 || p.y > 0.28) return false;
  return Math.abs(p.x) >= 0.095 && Math.abs(p.x) <= 0.19;
}

function isInsideCraniumVoid(p: THREE.Vector3): boolean {
  if (p.y < -0.15) return false;
  const dx = p.x / 0.42;
  const dy = (p.y - 0.26) / 0.42;
  const dz = (p.z + 0.10) / 0.48;
  return dx * dx + dy * dy + dz * dz < 0.96;
}

const _radial = new THREE.Vector3();

function classifySkullPoint(
  pos: THREE.Vector3,
  normal: THREE.Vector3,
  isMandible: boolean,
  shade: number
): { weight: number; region: RegionCode; role: NodeRole; isRidge: boolean } | null {
  if (isInsideOrbitalFunnel(pos) || isInsideNasalAperture(pos)) return null;
  if (shade < 0.42) return null;

  _radial.set(pos.x, pos.y - 0.12, pos.z + 0.08).normalize();
  if (normal.dot(_radial) < -0.12 && pos.y > -0.22) return null;
  if (!isMandible && pos.y < -0.35 && normal.y < -0.50) return null;

  if (isMandible) {
    const region =
      Math.abs(pos.x) > 0.26
        ? REGION_ID.MIRROR
        : pos.z < 0.14
        ? REGION_ID.PHANTOM
        : REGION_ID.BLACKWALL;
    const jawRidge = pos.y < -0.68 || Math.abs(pos.x) > 0.34;
    return {
      weight: jawRidge ? 1.28 : 0.88,
      region,
      role: NODE_ROLE.SKULL_VAULT,
      isRidge: jawRidge,
    };
  }

  if (isNearOrbitalRim(pos)) {
    return { weight: 1.95, region: REGION_ID.BLACKWALL, role: NODE_ROLE.EYE_RIM, isRidge: true };
  }

  if (isNearNasalRim(pos)) {
    return { weight: 1.55, region: REGION_ID.BLACKWALL, role: NODE_ROLE.SKULL_VAULT, isRidge: true };
  }

  // Cheekbone / zygomatic prominence
  if (Math.abs(pos.x) > 0.28 && pos.y >= -0.14 && pos.y <= 0.14 && pos.z > 0.0) {
    return { weight: 1.48, region: REGION_ID.MIRROR, role: NODE_ROLE.SKULL_VAULT, isRidge: true };
  }

  // Brow & forehead contour
  if (pos.y >= 0.18 && pos.z >= 0.20) {
    return { weight: 1.38, region: REGION_ID.BLACKWALL, role: NODE_ROLE.SKULL_VAULT, isRidge: true };
  }

  // Temporal suture & parietal transition
  if (Math.abs(pos.x) > 0.36 && pos.y >= 0.05) {
    return { weight: 1.18, region: REGION_ID.TRACE, role: NODE_ROLE.SKULL_VAULT, isRidge: false };
  }

  // Occipital silhouette
  if (pos.z <= -0.28) {
    return { weight: 1.05, region: REGION_ID.PHANTOM, role: NODE_ROLE.SKULL_VAULT, isRidge: false };
  }

  // Full cranium vault continuity
  return { weight: 1.15, region: REGION_ID.TRACE, role: NODE_ROLE.SKULL_VAULT, isRidge: false };
}

// =============================================================================
// AREA-WEIGHTED TRIANGLE POOL
// =============================================================================

interface TrianglePool {
  positions: Float32Array;
  normals: Float32Array;
  colors: Float32Array;
  cdf: Float64Array;
  triCount: number;
  totalArea: number;
  isMandibleFlags: Uint8Array;
}

function buildTrianglePool(
  geometries: Array<{ geo: THREE.BufferGeometry; isMandible: boolean }>,
  weightFn?: (c: THREE.Vector3, n: THREE.Vector3, isMandible: boolean, shade: number) => number
): TrianglePool {
  let totalTris = 0;
  for (const item of geometries) {
    const pos = item.geo.getAttribute('position');
    if (pos) totalTris += Math.floor(pos.count / 3);
  }

  const positions = new Float32Array(totalTris * 9);
  const normals = new Float32Array(totalTris * 9);
  const colors = new Float32Array(totalTris);
  const cdf = new Float64Array(totalTris);
  const isMandibleFlags = new Uint8Array(totalTris);

  const v0 = new THREE.Vector3();
  const v1 = new THREE.Vector3();
  const v2 = new THREE.Vector3();
  const n0 = new THREE.Vector3();
  const n1 = new THREE.Vector3();
  const n2 = new THREE.Vector3();
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const cross = new THREE.Vector3();
  const centroid = new THREE.Vector3();
  const avgNrm = new THREE.Vector3();

  let writeTri = 0;
  let runningArea = 0;

  for (const { geo, isMandible } of geometries) {
    const posAttr = geo.getAttribute('position');
    const nrmAttr = geo.getAttribute('normal');
    const colAttr = geo.getAttribute('color');
    if (!posAttr || !nrmAttr) continue;

    const triCount = Math.floor(posAttr.count / 3);
    for (let t = 0; t < triCount; t++) {
      const i0 = t * 3;
      const i1 = t * 3 + 1;
      const i2 = t * 3 + 2;

      v0.fromBufferAttribute(posAttr, i0);
      v1.fromBufferAttribute(posAttr, i1);
      v2.fromBufferAttribute(posAttr, i2);
      n0.fromBufferAttribute(nrmAttr, i0);
      n1.fromBufferAttribute(nrmAttr, i1);
      n2.fromBufferAttribute(nrmAttr, i2);

      e1.subVectors(v1, v0);
      e2.subVectors(v2, v0);
      cross.crossVectors(e1, e2);
      const area = 0.5 * cross.length();
      if (area <= 1e-8) continue;

      let shade = 1.0;
      if (colAttr) {
        const lum0 = colAttr.getX(i0) * 0.3 + colAttr.getY(i0) * 0.5 + colAttr.getZ(i0) * 0.2;
        const lum1 = colAttr.getX(i1) * 0.3 + colAttr.getY(i1) * 0.5 + colAttr.getZ(i1) * 0.2;
        const lum2 = colAttr.getX(i2) * 0.3 + colAttr.getY(i2) * 0.5 + colAttr.getZ(i2) * 0.2;
        shade = (lum0 + lum1 + lum2) / 3.0;
      }

      let weight = 1.0;
      if (weightFn) {
        centroid.addVectors(v0, v1).add(v2).multiplyScalar(1 / 3);
        avgNrm.addVectors(n0, n1).add(n2).normalize();
        weight = weightFn(centroid, avgNrm, isMandible, shade);
        if (weight <= 0) continue;
      }

      const b9 = writeTri * 9;
      positions[b9] = v0.x;
      positions[b9 + 1] = v0.y;
      positions[b9 + 2] = v0.z;
      positions[b9 + 3] = v1.x;
      positions[b9 + 4] = v1.y;
      positions[b9 + 5] = v1.z;
      positions[b9 + 6] = v2.x;
      positions[b9 + 7] = v2.y;
      positions[b9 + 8] = v2.z;

      normals[b9] = n0.x;
      normals[b9 + 1] = n0.y;
      normals[b9 + 2] = n0.z;
      normals[b9 + 3] = n1.x;
      normals[b9 + 4] = n1.y;
      normals[b9 + 5] = n1.z;
      normals[b9 + 6] = n2.x;
      normals[b9 + 7] = n2.y;
      normals[b9 + 8] = n2.z;

      colors[writeTri] = shade;
      isMandibleFlags[writeTri] = isMandible ? 1 : 0;

      runningArea += area * weight;
      cdf[writeTri] = runningArea;
      writeTri++;
    }
  }

  return {
    positions,
    normals,
    colors,
    cdf,
    triCount: writeTri,
    totalArea: runningArea,
    isMandibleFlags,
  };
}

function binarySearchCdf(cdf: Float64Array, length: number, target: number): number {
  let lo = 0;
  let hi = length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (cdf[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function sampleFromPool(
  rng: Rng,
  pool: TrianglePool,
  outPos: THREE.Vector3,
  outNrm: THREE.Vector3
): { isMandible: boolean; shade: number } {
  const target = rng() * pool.totalArea;
  const t = binarySearchCdf(pool.cdf, pool.triCount, target);

  const r1 = rng();
  const r2 = rng();
  const sqR1 = Math.sqrt(r1);
  const w0 = 1.0 - sqR1;
  const w1 = sqR1 * (1.0 - r2);
  const w2 = sqR1 * r2;

  const b = t * 9;
  outPos.set(
    pool.positions[b] * w0 + pool.positions[b + 3] * w1 + pool.positions[b + 6] * w2,
    pool.positions[b + 1] * w0 + pool.positions[b + 4] * w1 + pool.positions[b + 7] * w2,
    pool.positions[b + 2] * w0 + pool.positions[b + 5] * w1 + pool.positions[b + 8] * w2
  );
  outNrm
    .set(
      pool.normals[b] * w0 + pool.normals[b + 3] * w1 + pool.normals[b + 6] * w2,
      pool.normals[b + 1] * w0 + pool.normals[b + 4] * w1 + pool.normals[b + 7] * w2,
      pool.normals[b + 2] * w0 + pool.normals[b + 5] * w1 + pool.normals[b + 8] * w2
    )
    .normalize();

  return {
    isMandible: pool.isMandibleFlags[t] === 1,
    shade: pool.colors[t] ?? 1.0,
  };
}

const _t1 = new THREE.Vector3();
const _t2 = new THREE.Vector3();
const _refY = new THREE.Vector3(0, 1, 0);
const _refX = new THREE.Vector3(1, 0, 0);
const _mid = new THREE.Vector3();
const _avgN = new THREE.Vector3();
const _delta = new THREE.Vector3();

function orthonormalTangentBasis(nrm: THREE.Vector3): [THREE.Vector3, THREE.Vector3] {
  const ref = Math.abs(nrm.y) < 0.85 ? _refY : _refX;
  _t1.crossVectors(nrm, ref).normalize();
  _t2.crossVectors(nrm, _t1).normalize();
  return [_t1, _t2];
}

function isSurfaceArcValid(a: NeuralNode, b: NeuralNode, maxDist: number): boolean {
  const distSq = a.position.distanceToSquared(b.position);
  if (distSq < 1.6e-5 || distSq > maxDist * maxDist) return false;
  const dist = Math.sqrt(distSq);

  if (a.isCrown && b.isCrown) {
    return dist <= 0.16 && a.normal.dot(b.normal) > -0.25;
  }
  if (a.isCrown !== b.isCrown) {
    const crown = a.isCrown ? a : b;
    const skull = a.isCrown ? b : a;
    return crown.position.y <= 0.84 && skull.position.y >= 0.42 && dist <= 0.34;
  }

  // Strictly prevent chords crossing skull curvature or cavities
  if (dist > 0.045 && a.normal.dot(b.normal) < 0.22) return false;
  _avgN.addVectors(a.normal, b.normal).normalize();
  _delta.subVectors(b.position, a.position).divideScalar(dist);
  if (Math.abs(_delta.dot(_avgN)) > 0.44) return false;

  if (dist > 0.05) {
    _mid.lerpVectors(a.position, b.position, 0.35);
    if (isInsideOrbitalFunnel(_mid) || isInsideNasalAperture(_mid) || isInsideCraniumVoid(_mid)) {
      return false;
    }
    _mid.lerpVectors(a.position, b.position, 0.65);
    if (isInsideOrbitalFunnel(_mid) || isInsideNasalAperture(_mid) || isInsideCraniumVoid(_mid)) {
      return false;
    }
  }
  return true;
}

// =============================================================================
// MULTI-SCALE NODE-ONLY CROWNED SKULL CONSTELLATION GENERATOR
// =============================================================================

export function generateSkullNeuralGraph(
  skull: LoadedSkullParts,
  crown: LoadedCrownParts,
  profile: ObservatoryDensityProfile,
  seed: number
): NeuralCloud {
  const rng = makeRng(seed);
  const nodes: NeuralNode[] = [];
  const connections: Connection[] = [];
  const edgeMap = new Map<number, number>(); // key -> connection index (upgrade class if higher priority links)
  const scratchNear: number[] = [];
  const pSample = new THREE.Vector3();
  const nSample = new THREE.Vector3();

  const addEdge = (a: number, b: number, edgeClass: EdgeClassCode) => {
    if (a === b) return;
    const lo = a < b ? a : b;
    const hi = a < b ? b : a;
    const key = lo * 1048576 + hi;
    const existingIdx = edgeMap.get(key);
    if (existingIdx !== undefined) {
      if (connections[existingIdx][2] < edgeClass) {
        connections[existingIdx][2] = edgeClass;
      }
      return;
    }
    edgeMap.set(key, connections.length);
    connections.push([lo, hi, edgeClass]);
  };

  // ---------------------------------------------------------------------------
  // 1. CONTINUOUS ANATOMICAL SURFACE STRATA (Zero empty cranial patches)
  // ---------------------------------------------------------------------------
  const skullSources = [
    ...skull.craniumGeometries.map((geo) => ({ geo, isMandible: false })),
    ...skull.mandibleGeometries.map((geo) => ({ geo, isMandible: true })),
  ];

  const skullPool = buildTrianglePool(skullSources, (centroid, nrm, isMandible, shade) => {
    const info = classifySkullPoint(centroid, nrm, isMandible, shade);
    return info ? info.weight : 0;
  });

  const surfaceIndices: number[] = [];
  const surfaceGrid = new SpatialHash(0.058);

  if (skullPool.triCount > 0 && skullPool.totalArea > 0) {
    // Packed spacing calibrated to skull surface area (~4.1u^2) so 11,600 HIGH / 4,800 Mobile nodes realize fully
    const minSurfaceSep =
      profile.skullSurfaceCount > 8000
        ? 0.0065
        : profile.skullSurfaceCount > 4500
        ? 0.011
        : 0.017;
    const minSepSq = minSurfaceSep * minSurfaceSep;
    const maxAttempts = profile.skullSurfaceCount * 8;

    for (let attempt = 0; attempt < maxAttempts && surfaceIndices.length < profile.skullSurfaceCount; attempt++) {
      const { isMandible, shade } = sampleFromPool(rng, skullPool, pSample, nSample);
      const info = classifySkullPoint(pSample, nSample, isMandible, shade);
      if (!info) continue;

      surfaceGrid.neighboursInto(pSample, scratchNear);
      let tooClose = false;
      for (let i = 0; i < scratchNear.length; i++) {
        if (nodes[scratchNear[i]].position.distanceToSquared(pSample) < minSepSq) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;

      // Subtle stratified cortical depth offset (surface + slight inner/outer micro-thickness)
      const layerRoll = rng();
      const layer = layerRoll < 0.72 ? 0 : layerRoll < 0.90 ? 1 : 2;
      const depthShift =
        layer === 0 ? range(rng, -0.002, 0.004) : layer === 1 ? range(rng, 0.005, 0.014) : range(rng, -0.012, -0.003);

      const pos = pSample.clone().addScaledVector(nSample, depthShift);
      if (isInsideOrbitalFunnel(pos) || isInsideNasalAperture(pos) || (depthShift < 0 && isInsideCraniumVoid(pos))) {
        continue;
      }

      const idx = nodes.length;
      const szSpec = info.role === NODE_ROLE.EYE_RIM
        ? NODE_SIZE_COSMOS.eyeRim
        : info.isRidge
        ? NODE_SIZE_COSMOS.ridgeDetail
        : layer === 0
        ? NODE_SIZE_COSMOS.surfaceMicro
        : NODE_SIZE_COSMOS.volumetricDepth;

      nodes.push({
        position: pos,
        normal: nSample.clone(),
        layer,
        phase: rng() * Math.PI * 2,
        size: range(rng, szSpec.min, szSpec.max),
        region: info.region,
        role: info.role,
        isCrown: false,
      });
      surfaceIndices.push(idx);
      surfaceGrid.insert(idx, pos);
    }

    // Wire irregular variable-k organic local surface mesh (no uniform triangle grid!)
    const maxEdgeLen = profile.skullSurfaceCount > 8000 ? 0.056 : 0.078;
    const deg = new Uint8Array(nodes.length);
    const cands: Array<{ j: number; dSq: number }> = [];

    for (let s = 0; s < surfaceIndices.length; s++) {
      const iA = surfaceIndices[s];
      const nA = nodes[iA];
      const targetK = rangeInt(rng, profile.localKRange.min, profile.localKRange.max);
      if (deg[iA] >= targetK) continue;

      surfaceGrid.neighboursInto(nA.position, scratchNear);
      cands.length = 0;

      for (let k = 0; k < scratchNear.length; k++) {
        const j = scratchNear[k];
        if (j <= iA || deg[j] >= profile.localKRange.max + 2) continue;
        const dSq = nA.position.distanceToSquared(nodes[j].position);
        if (dSq <= maxEdgeLen * maxEdgeLen) {
          cands.push({ j, dSq });
        }
      }

      cands.sort((u, v) => u.dSq - v.dSq);
      const poolLimit = Math.min(cands.length, targetK + 4);
      let linked = deg[iA];

      for (let c = 0; c < poolLimit && linked < targetK; c++) {
        // Skip occasional nearest neighbor organically so branching varies asymmetrically
        if (c > 0 && rng() < 0.24) continue;
        const iB = cands[c].j;
        const nB = nodes[iB];
        if (!isSurfaceArcValid(nA, nB, maxEdgeLen)) continue;

        const isStructural =
          (nA.role === NODE_ROLE.EYE_RIM && nB.role === NODE_ROLE.EYE_RIM) ||
          (cands[c].dSq > (maxEdgeLen * 0.56) ** 2 && rng() < 0.38);

        addEdge(
          iA,
          iB,
          isStructural ? EDGE_CLASS.STRUCTURAL_PATHWAY : EDGE_CLASS.FINE_FILAMENT
        );
        deg[iA]++;
        deg[iB]++;
        linked++;
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 2. VOLUMETRIC ANATOMICAL SOMA HUBS & INNER/OUTER CORTICAL CLUSTERS
  // ---------------------------------------------------------------------------
  const hubIndices: number[] = [];

  if (skullPool.triCount > 0 && skullPool.totalArea > 0) {
    const hubGrid = new SpatialHash(0.045);
    const minHubDistSq = (profile.skullHubCount > 600 ? 0.024 : 0.036) ** 2;

    for (let attempt = 0; attempt < profile.skullHubCount * 8 && hubIndices.length < profile.skullHubCount; attempt++) {
      const { isMandible, shade } = sampleFromPool(rng, skullPool, pSample, nSample);
      const info = classifySkullPoint(pSample, nSample, isMandible, shade);
      if (!info) continue;

      hubGrid.neighboursInto(pSample, scratchNear);
      let tooClose = false;
      for (let i = 0; i < scratchNear.length; i++) {
        if (nodes[scratchNear[i]].position.distanceToSquared(pSample) < minHubDistSq) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;

      const hubPos = pSample.clone().addScaledVector(nSample, 0.007);
      const hubIdx = nodes.length;
      const hubSz =
        info.role === NODE_ROLE.EYE_RIM
          ? NODE_SIZE_COSMOS.eyeRim
          : info.isRidge
          ? NODE_SIZE_COSMOS.ridgeDetail
          : NODE_SIZE_COSMOS.hubCluster;

      nodes.push({
        position: hubPos,
        normal: nSample.clone(),
        layer: 0,
        phase: rng() * Math.PI * 2,
        size: range(rng, hubSz.min, hubSz.max) * 1.15,
        region: info.region,
        role: info.role,
        isCrown: false,
      });
      hubIndices.push(hubIdx);
      hubGrid.insert(hubIdx, hubPos);

      // Anchor hub firmly into nearby surface foundation
      surfaceGrid.neighboursInto(hubPos, scratchNear);
      let anchors = 0;
      for (let k = 0; k < scratchNear.length && anchors < 3; k++) {
        const sIdx = scratchNear[k];
        if (hubPos.distanceToSquared(nodes[sIdx].position) < 0.0055 && rng() < 0.65) {
          addEdge(hubIdx, sIdx, EDGE_CLASS.STRUCTURAL_PATHWAY);
          anchors++;
        }
      }

      // Spawn tangential satellites + subsurface & halo cortical volumetric satellites
      const [uAxis, vAxis] = orthonormalTangentBasis(nSample);
      const satTarget = Math.max(
        3,
        Math.round(
          rangeInt(rng, profile.nodesPerHub.min, profile.nodesPerHub.max) *
            Math.min(1.3, Math.max(0.6, info.weight * 0.78))
        )
      );

      let prevSat = hubIdx;
      for (let s = 0; s < satTarget; s++) {
        const angle = rng() * Math.PI * 2;
        const rad = range(rng, 0.008, info.role === NODE_ROLE.EYE_RIM ? 0.032 : 0.052);
        const depthMode = s % 5;
        const depthOff =
          depthMode === 0
            ? range(rng, -0.028, -0.010) // inner cortical stratum
            : depthMode === 4
            ? range(rng, 0.012, 0.026) // delicate outer cortex halo
            : range(rng, -0.004, 0.010); // tangential surface

        const satPos = hubPos
          .clone()
          .addScaledVector(uAxis, Math.cos(angle) * rad)
          .addScaledVector(vAxis, Math.sin(angle) * rad)
          .addScaledVector(nSample, depthOff);

        if (
          isInsideOrbitalFunnel(satPos) ||
          isInsideNasalAperture(satPos) ||
          (depthOff < 0 && isInsideCraniumVoid(satPos))
        ) {
          continue;
        }

        const satIdx = nodes.length;
        const szRange =
          depthMode === 0 || depthMode === 4
            ? NODE_SIZE_COSMOS.volumetricDepth
            : info.role === NODE_ROLE.EYE_RIM
            ? NODE_SIZE_COSMOS.eyeRim
            : NODE_SIZE_COSMOS.surfaceMicro;

        nodes.push({
          position: satPos,
          normal: nSample.clone(),
          layer: depthMode === 0 ? 2 : depthMode === 4 ? 1 : 0,
          phase: rng() * Math.PI * 2,
          size: range(rng, szRange.min, szRange.max),
          region: info.region,
          role: info.role,
          isCrown: false,
        });

        addEdge(
          s < 3 || rng() < 0.45 ? hubIdx : prevSat,
          satIdx,
          EDGE_CLASS.FINE_FILAMENT
        );
        if (s > 1 && rng() < 0.25) {
          addEdge(hubIdx, satIdx, EDGE_CLASS.FINE_FILAMENT);
        }
        prevSat = satIdx;
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 3. DENTAL ARCADE MICRO-CLUSTERS
  // ---------------------------------------------------------------------------
  if (skull.teethGeometries.length > 0) {
    const teethPool = buildTrianglePool(
      skull.teethGeometries.map((geo) => ({ geo, isMandible: false })),
      (c) => (c.z > 0.25 ? 1.55 : 0.68)
    );
    const teethGrid = new SpatialHash(0.04);
    const toothIndices: number[] = [];

    for (let i = 0; i < profile.teethNodeCount && teethPool.triCount > 0; i++) {
      sampleFromPool(rng, teethPool, pSample, nSample);
      if (nSample.z < -0.25) continue;
      const tPos = pSample.clone().addScaledVector(nSample, 0.002);
      const tIdx = nodes.length;
      nodes.push({
        position: tPos,
        normal: nSample.clone(),
        layer: 0,
        phase: rng() * Math.PI * 2,
        size: range(rng, NODE_SIZE_COSMOS.teeth.min, NODE_SIZE_COSMOS.teeth.max),
        region: REGION_ID.BLACKWALL,
        role: NODE_ROLE.TEETH,
        isCrown: false,
      });
      toothIndices.push(tIdx);
      teethGrid.insert(tIdx, tPos);
    }

    for (const tA of toothIndices) {
      teethGrid.neighboursInto(nodes[tA].position, scratchNear);
      let tDeg = 0;
      for (const tB of scratchNear) {
        if (tB <= tA || tDeg >= 3) continue;
        if (nodes[tA].position.distanceToSquared(nodes[tB].position) < 0.0012) {
          addEdge(tA, tB, EDGE_CLASS.FINE_FILAMENT);
          tDeg++;
        }
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 4. LONG SURFACE-AWARE CURVED CORTICAL AXON PATHWAYS (Active Conduits)
  // ---------------------------------------------------------------------------
  const hubSpatial = new SpatialHash(0.22);
  for (const hIdx of hubIndices) {
    hubSpatial.insert(hIdx, nodes[hIdx].position);
  }

  // Hub-to-hub structural cranial suture pathways
  const hubDeg = new Uint8Array(nodes.length);
  for (const hA of hubIndices) {
    const posA = nodes[hA].position;
    hubSpatial.neighboursInto(posA, scratchNear);
    const candidates = scratchNear
      .filter((hB) => hB > hA && isSurfaceArcValid(nodes[hA], nodes[hB], 0.24))
      .sort((u, v) => posA.distanceToSquared(nodes[u].position) - posA.distanceToSquared(nodes[v].position));

    let linked = hubDeg[hA];
    for (let c = 0; c < candidates.length && linked < 3; c++) {
      const hB = candidates[c];
      if (hubDeg[hB] >= 4) continue;
      addEdge(hA, hB, EDGE_CLASS.STRUCTURAL_PATHWAY);
      linked++;
      hubDeg[hA] = linked;
      hubDeg[hB]++;
    }
  }

  // Long subdivided curved pathways carrying traveling activation signals across lobes
  for (let pIdx = 0; pIdx < profile.pathwayCount && hubIndices.length > 6; pIdx++) {
    const startHub = hubIndices[pickIndex(rng, hubIndices.length)];
    let currIdx = startHub;
    const visited = new Set<number>([currIdx]);
    const targetPos = nodes[hubIndices[pickIndex(rng, hubIndices.length)]].position;
    const steps = rangeInt(rng, profile.pointsPerPathway.min, profile.pointsPerPathway.max);

    for (let s = 0; s < steps; s++) {
      const currNode = nodes[currIdx];
      hubSpatial.neighboursInto(currNode.position, scratchNear);
      const desiredDir = _delta.subVectors(targetPos, currNode.position).normalize();

      let nextHub = -1;
      let bestScore = -999;

      for (let k = 0; k < scratchNear.length; k++) {
        const candIdx = scratchNear[k];
        if (visited.has(candIdx)) continue;
        const cand = nodes[candIdx];
        if (!isSurfaceArcValid(currNode, cand, 0.28)) continue;
        const stepVec = pSample.subVectors(cand.position, currNode.position);
        const d = stepVec.length();
        if (d < 0.045 || d > 0.26) continue;
        const align = stepVec.divideScalar(d).dot(desiredDir);
        const score = align - d * 0.55 + (rng() - 0.5) * 0.20;
        if (score > bestScore) {
          bestScore = score;
          nextHub = candIdx;
        }
      }

      if (nextHub < 0) break;

      const nextNode = nodes[nextHub];
      const dist = currNode.position.distanceTo(nextNode.position);
      if (dist > 0.11) {
        const midPos = new THREE.Vector3().lerpVectors(currNode.position, nextNode.position, 0.5);
        const midNrm = nSample.addVectors(currNode.normal, nextNode.normal).normalize();
        midPos.addScaledVector(midNrm, 0.0085);

        if (!isInsideOrbitalFunnel(midPos) && !isInsideNasalAperture(midPos) && !isInsideCraniumVoid(midPos)) {
          const midIdx = nodes.length;
          nodes.push({
            position: midPos,
            normal: midNrm.clone(),
            layer: 1,
            phase: rng() * Math.PI * 2,
            size: range(rng, NODE_SIZE_COSMOS.pathwayDot.min, NODE_SIZE_COSMOS.pathwayDot.max),
            region: currNode.region,
            role: NODE_ROLE.SKULL_VAULT,
            isCrown: false,
          });
          addEdge(currIdx, midIdx, EDGE_CLASS.ACTIVE_CONDUIT);
          addEdge(midIdx, nextHub, EDGE_CLASS.ACTIVE_CONDUIT);
        } else {
          addEdge(currIdx, nextHub, EDGE_CLASS.ACTIVE_CONDUIT);
        }
      } else {
        addEdge(currIdx, nextHub, EDGE_CLASS.ACTIVE_CONDUIT);
      }

      visited.add(nextHub);
      currIdx = nextHub;
    }
  }

  // ---------------------------------------------------------------------------
  // 5. INTRICATE MINIATURE GOTHIC NEURAL CROWN (2,000-3,500 HIGH nodes)
  // ---------------------------------------------------------------------------
  const crownIndices: number[] = [];

  const circletPool = buildTrianglePool(
    crown.circletGeometries.map((geo) => ({ geo, isMandible: false })),
    (c) => {
      if (Math.abs(c.y - 0.61) < 0.032 || Math.abs(c.y - 0.815) < 0.032) return 1.95;
      return 0.82;
    }
  );
  const archPool = buildTrianglePool(
    crown.archGeometries.map((geo) => ({ geo, isMandible: false })),
    (c) => (c.y > 1.15 ? 1.65 : 1.05)
  );
  const gemPool = buildTrianglePool(
    crown.gemstoneGeometries.map((geo) => ({ geo, isMandible: false }))
  );

  const crownSpatial = new SpatialHash(0.095);

  const addCrownSamples = (
    pool: TrianglePool,
    targetCount: number,
    role: NodeRole,
    sizeSpec: { min: number; max: number },
    minSpacing: number
  ) => {
    if (pool.triCount <= 0 || pool.totalArea <= 0) return;
    const minSq = minSpacing * minSpacing;
    for (let attempt = 0, added = 0; attempt < targetCount * 8 && added < targetCount; attempt++) {
      sampleFromPool(rng, pool, pSample, nSample);
      crownSpatial.neighboursInto(pSample, scratchNear);
      let tooClose = false;
      for (let i = 0; i < scratchNear.length; i++) {
        if (nodes[scratchNear[i]].position.distanceToSquared(pSample) < minSq) {
          tooClose = true;
          break;
        }
      }
      if (tooClose) continue;

      const idx = nodes.length;
      nodes.push({
        position: pSample.clone().addScaledVector(nSample, 0.002),
        normal: nSample.clone(),
        layer: 0,
        phase: rng() * Math.PI * 2,
        size: range(rng, sizeSpec.min, sizeSpec.max),
        region: REGION_ID.CROWN,
        role,
        isCrown: true,
      });
      crownIndices.push(idx);
      crownSpatial.insert(idx, pSample);
      added++;
    }
  };

  addCrownSamples(
    circletPool,
    profile.crownCircletSamples,
    NODE_ROLE.CROWN_GOLD,
    NODE_SIZE_COSMOS.crownGold,
    profile.crownCircletSamples > 800 ? 0.0055 : 0.009
  );
  addCrownSamples(
    archPool,
    profile.crownArchSamples,
    NODE_ROLE.CROWN_GOLD,
    NODE_SIZE_COSMOS.crownGold,
    profile.crownArchSamples > 900 ? 0.0055 : 0.009
  );
  addCrownSamples(
    gemPool,
    profile.crownGemSamples,
    NODE_ROLE.CROWN_GEM,
    NODE_SIZE_COSMOS.crownGem,
    0.0035
  );

  // Wire dense antique gold filigree & structural gothic arch tracery
  const crownDeg = new Uint8Array(nodes.length);
  const crownCands: Array<{ j: number; dSq: number }> = [];
  for (let ci = 0; ci < crownIndices.length; ci++) {
    const cIdx = crownIndices[ci];
    const nodeA = nodes[cIdx];
    const maxLen = nodeA.role === NODE_ROLE.CROWN_GEM ? 0.065 : 0.095;
    crownSpatial.neighboursInto(nodeA.position, scratchNear);
    crownCands.length = 0;

    for (let k = 0; k < scratchNear.length; k++) {
      const j = scratchNear[k];
      if (j === cIdx) continue;
      const dSq = nodeA.position.distanceToSquared(nodes[j].position);
      if (dSq <= maxLen * maxLen && nodeA.normal.dot(nodes[j].normal) > -0.22) {
        crownCands.push({ j, dSq });
      }
    }

    crownCands.sort((u, v) => u.dSq - v.dSq);
    const maxTarget = nodeA.role === NODE_ROLE.CROWN_GEM ? 5 : 4;
    let deg = crownDeg[cIdx];

    for (let c = 0; c < crownCands.length && deg < maxTarget; c++) {
      const j = crownCands[c].j;
      if (crownDeg[j] >= 6) continue;
      const isMainRib = candsDistanceClass(crownCands[c].dSq, maxLen);
      addEdge(cIdx, j, isMainRib);
      deg++;
      crownDeg[cIdx] = deg;
      crownDeg[j]++;
    }
  }

  // Wire living Active Conduits descending from Crown base into upper Skull vault & brow
  const upperSkullHubs = hubIndices.filter((idx) => nodes[idx].position.y >= 0.40);
  const skullBridgeGrid = new SpatialHash(0.32);
  for (const sIdx of upperSkullHubs) {
    skullBridgeGrid.insert(sIdx, nodes[sIdx].position);
  }

  for (let ci = 0; ci < crownIndices.length; ci++) {
    const cIdx = crownIndices[ci];
    const cNode = nodes[cIdx];
    if (cNode.position.y > 0.72 || rng() > 0.34) continue;

    skullBridgeGrid.neighboursInto(cNode.position, scratchNear);
    let bestSkull = -1;
    let bestDSq = 0.32 * 0.32;
    for (let k = 0; k < scratchNear.length; k++) {
      const sIdx = scratchNear[k];
      const dSq = cNode.position.distanceToSquared(nodes[sIdx].position);
      if (dSq < bestDSq) {
        bestDSq = dSq;
        bestSkull = sIdx;
      }
    }
    if (bestSkull >= 0) {
      addEdge(cIdx, bestSkull, EDGE_CLASS.ACTIVE_CONDUIT);
    }
  }

  // ---------------------------------------------------------------------------
  // 6. ADJACENCY GRAPH & SEED POOLS FOR DIRECTED CASCADES
  // ---------------------------------------------------------------------------
  const adjacency: Adjacency = Array.from({ length: nodes.length }, () => []);
  for (let i = 0; i < connections.length; i++) {
    const a = connections[i][0];
    const b = connections[i][1];
    adjacency[a].push(b);
    adjacency[b].push(a);
  }

  const regionSeeds: Record<RegionCode, number[]> = {
    [REGION_ID.GENERAL]: [],
    [REGION_ID.BLACKWALL]: [],
    [REGION_ID.TRACE]: [],
    [REGION_ID.PHANTOM]: [],
    [REGION_ID.MIRROR]: [],
    [REGION_ID.CROWN]: [],
  };
  const eyeRimSeeds: number[] = [];

  for (let i = 0; i < nodes.length; i++) {
    if (adjacency[i].length > 0) {
      regionSeeds[nodes[i].region].push(i);
      if (nodes[i].role === NODE_ROLE.EYE_RIM) eyeRimSeeds.push(i);
    }
  }

  return { nodes, connections, adjacency, regionSeeds, eyeRimSeeds };
}

function candsDistanceClass(dSq: number, maxLen: number): EdgeClassCode {
  if (dSq > (maxLen * 0.62) ** 2) return EDGE_CLASS.STRUCTURAL_PATHWAY;
  return EDGE_CLASS.FINE_FILAMENT;
}

// =============================================================================
// TOPOLOGY BFS CASCADES
// =============================================================================

export function computeHopDistances(
  adjacency: Adjacency,
  seeds: number[],
  out: Float32Array
): void {
  out.fill(UNREACHABLE);
  if (seeds.length === 0 || adjacency.length === 0) return;

  const queue = new Int32Array(adjacency.length);
  let head = 0;
  let tail = 0;

  for (let i = 0; i < seeds.length; i++) {
    const seed = seeds[i];
    if (seed < 0 || seed >= adjacency.length || out[seed] === 0) continue;
    out[seed] = 0;
    queue[tail++] = seed;
  }

  while (head < tail) {
    const current = queue[head++];
    const nextHop = out[current] + 1;
    const nbrs = adjacency[current];

    for (let i = 0; i < nbrs.length; i++) {
      const neighbour = nbrs[i];
      if (out[neighbour] > nextHop) {
        out[neighbour] = nextHop;
        queue[tail++] = neighbour;
      }
    }
  }
}

export function pickCascadeSeeds(
  rng: Rng,
  adjacency: Adjacency,
  count: number,
  preferredPool?: number[]
): number[] {
  const pool =
    preferredPool && preferredPool.length > 0 ? preferredPool : null;
  const total = pool ? pool.length : adjacency.length;
  if (total === 0) return [];

  const seeds: number[] = [];
  for (let i = 0; i < count; i++) {
    let best = pool ? pool[pickIndex(rng, total)] : pickIndex(rng, total);
    for (let attempt = 0; attempt < 6; attempt++) {
      const cand = pool ? pool[pickIndex(rng, total)] : pickIndex(rng, total);
      if (adjacency[cand].length > adjacency[best].length) best = cand;
    }
    seeds.push(best);
  }
  return seeds;
}
