import * as THREE from 'three';
import {
  EDGE_CLASS,
  type EdgeClassCode,
  type PlanetTopologyStyle,
  type ProjectPlanetSpec,
} from './config';
import { SpatialHash } from './neuralCloud';
import { makeRng, pickIndex, range, type Rng } from './random';

export interface GeneratedPlanetGeometry {
  pointsGeometry: THREE.BufferGeometry;
  linesGeometry: THREE.BufferGeometry;
  nodeCount: number;
  connectionCount: number;
}

interface RawPlanetNode {
  pos: THREE.Vector3;
  size: number;
  phase: number;
  color: THREE.Color;
}

type RawPlanetEdge = [number, number, EdgeClassCode];

/** Deterministic Fibonacci unit-sphere sample with gentle organic jitter. */
function spherePoint(idx: number, total: number, radius: number, rng: Rng): THREE.Vector3 {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const y = 1 - ((idx + 0.5) / Math.max(total, 1)) * 2;
  const rSlice = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = goldenAngle * idx + (rng() - 0.5) * 0.24;
  return new THREE.Vector3(
    Math.cos(theta) * rSlice * radius,
    y * radius,
    Math.sin(theta) * rSlice * radius
  );
}

function addNode(
  list: RawPlanetNode[],
  pos: THREE.Vector3,
  size: number,
  phase: number,
  color: THREE.Color
): number {
  const idx = list.length;
  list.push({ pos, size, phase, color });
  return idx;
}

/**
 * O(N) spatial-hashed irregular k-NN wiring producing 2,000-4,000 non-uniform biological edges
 * per planet sphere across FINE_FILAMENT and STRUCTURAL_PATHWAY tiers.
 */
function linkSpatialKnn(
  nodes: RawPlanetNode[],
  edgeMap: Map<number, number>,
  edges: RawPlanetEdge[],
  rng: Rng,
  kMin: number,
  kMax: number,
  maxDist: number,
  cellScale: number,
  structuralRatio: number
): void {
  const nLen = nodes.length;
  if (nLen === 0) return;

  const grid = new SpatialHash(Math.max(cellScale, 0.02));
  for (let i = 0; i < nLen; i++) {
    grid.insert(i, nodes[i].pos);
  }

  const deg = new Uint8Array(nLen);
  const near: number[] = [];
  const cands: Array<{ j: number; dSq: number }> = [];
  const maxDistSq = maxDist * maxDist;
  const structuralSq = (maxDist * 0.55) ** 2;

  const pushEdge = (a: number, b: number, cls: EdgeClassCode) => {
    if (a === b) return;
    const lo = a < b ? a : b;
    const hi = a < b ? b : a;
    const key = lo * 16384 + hi;
    const existing = edgeMap.get(key);
    if (existing !== undefined) {
      if (edges[existing][2] < cls) edges[existing][2] = cls;
      return;
    }
    edgeMap.set(key, edges.length);
    edges.push([lo, hi, cls]);
  };

  for (let i = 0; i < nLen; i++) {
    const targetK = kMin + Math.floor(rng() * (kMax - kMin + 1));
    if (deg[i] >= targetK) continue;

    grid.neighboursInto(nodes[i].pos, near);
    cands.length = 0;
    for (let m = 0; m < near.length; m++) {
      const j = near[m];
      if (j <= i || deg[j] >= kMax + 2) continue;
      const dSq = nodes[i].pos.distanceToSquared(nodes[j].pos);
      if (dSq > 1e-6 && dSq <= maxDistSq) {
        cands.push({ j, dSq });
      }
    }

    cands.sort((a, b) => a.dSq - b.dSq);
    const scanCap = Math.min(cands.length, targetK + 4);
    let linked = deg[i];

    for (let c = 0; c < scanCap && linked < targetK; c++) {
      if (c > 0 && rng() < 0.22) continue; // natural biological asymmetry
      const j = cands[c].j;
      const cls: EdgeClassCode =
        cands[c].dSq > structuralSq && rng() < structuralRatio
          ? EDGE_CLASS.STRUCTURAL_PATHWAY
          : EDGE_CLASS.FINE_FILAMENT;
      pushEdge(i, j, cls);
      deg[i]++;
      deg[j]++;
      linked++;
    }
  }
}

function addCurvedConduit(
  nodes: RawPlanetNode[],
  edgeMap: Map<number, number>,
  edges: RawPlanetEdge[],
  aIdx: number,
  bIdx: number,
  segments: number,
  bowFactor: number,
  color: THREE.Color,
  rng: Rng
): void {
  const start = nodes[aIdx].pos;
  const end = nodes[bIdx].pos;
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
  const midLen = mid.length();
  if (midLen > 1e-4) {
    mid.addScaledVector(mid.clone().divideScalar(midLen), bowFactor);
  }

  let prev = aIdx;
  const pushEdge = (u: number, v: number) => {
    const lo = u < v ? u : v;
    const hi = u < v ? v : u;
    const key = lo * 16384 + hi;
    const ex = edgeMap.get(key);
    if (ex !== undefined) {
      edges[ex][2] = EDGE_CLASS.ACTIVE_CONDUIT;
      return;
    }
    edgeMap.set(key, edges.length);
    edges.push([lo, hi, EDGE_CLASS.ACTIVE_CONDUIT]);
  };

  for (let s = 1; s < segments; s++) {
    const t = s / segments;
    const inv = 1 - t;
    const pt = new THREE.Vector3()
      .addScaledVector(start, inv * inv)
      .addScaledVector(mid, 2 * inv * t)
      .addScaledVector(end, t * t);
    const cur = addNode(nodes, pt, range(rng, 0.008, 0.015), rng() * Math.PI * 2, color);
    pushEdge(prev, cur);
    prev = cur;
  }
  pushEdge(prev, bIdx);
}

function packPlanetBuffers(
  nodes: RawPlanetNode[],
  edges: RawPlanetEdge[],
  rng: Rng
): GeneratedPlanetGeometry {
  const nCount = nodes.length;
  const pPos = new Float32Array(nCount * 3);
  const pSize = new Float32Array(nCount);
  const pPhase = new Float32Array(nCount);
  const pCol = new Float32Array(nCount * 3);

  for (let i = 0; i < nCount; i++) {
    const n = nodes[i];
    const i3 = i * 3;
    pPos[i3] = n.pos.x;
    pPos[i3 + 1] = n.pos.y;
    pPos[i3 + 2] = n.pos.z;
    pSize[i] = n.size;
    pPhase[i] = n.phase;
    pCol[i3] = n.color.r;
    pCol[i3 + 1] = n.color.g;
    pCol[i3 + 2] = n.color.b;
  }

  const pointsGeometry = new THREE.BufferGeometry();
  pointsGeometry.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pointsGeometry.setAttribute('size', new THREE.BufferAttribute(pSize, 1));
  pointsGeometry.setAttribute('phase', new THREE.BufferAttribute(pPhase, 1));
  pointsGeometry.setAttribute('nodeColor', new THREE.BufferAttribute(pCol, 3));

  const eCount = edges.length;
  const lPos = new Float32Array(eCount * 6);
  const lT = new Float32Array(eCount * 2);
  const lSeed = new Float32Array(eCount * 2);
  const lClass = new Float32Array(eCount * 2);
  const lPhase = new Float32Array(eCount * 2);
  const lCol = new Float32Array(eCount * 6);

  for (let i = 0; i < eCount; i++) {
    const a = edges[i][0];
    const b = edges[i][1];
    const edgeClass = edges[i][2];
    const nA = nodes[a];
    const nB = nodes[b];

    const i2 = i * 2;
    const i6 = i * 6;
    lPos[i6] = nA.pos.x;
    lPos[i6 + 1] = nA.pos.y;
    lPos[i6 + 2] = nA.pos.z;
    lPos[i6 + 3] = nB.pos.x;
    lPos[i6 + 4] = nB.pos.y;
    lPos[i6 + 5] = nB.pos.z;

    lT[i2] = 0;
    lT[i2 + 1] = 1;

    const s = rng();
    lSeed[i2] = s;
    lSeed[i2 + 1] = s;

    lClass[i2] = edgeClass;
    lClass[i2 + 1] = edgeClass;

    lPhase[i2] = nA.phase;
    lPhase[i2 + 1] = nB.phase;

    lCol[i6] = nA.color.r;
    lCol[i6 + 1] = nA.color.g;
    lCol[i6 + 2] = nA.color.b;
    lCol[i6 + 3] = nB.color.r;
    lCol[i6 + 4] = nB.color.g;
    lCol[i6 + 5] = nB.color.b;
  }

  const linesGeometry = new THREE.BufferGeometry();
  linesGeometry.setAttribute('position', new THREE.BufferAttribute(lPos, 3));
  linesGeometry.setAttribute('edgeT', new THREE.BufferAttribute(lT, 1));
  linesGeometry.setAttribute('edgeSeed', new THREE.BufferAttribute(lSeed, 1));
  linesGeometry.setAttribute('edgeClass', new THREE.BufferAttribute(lClass, 1));
  linesGeometry.setAttribute('phase', new THREE.BufferAttribute(lPhase, 1));
  linesGeometry.setAttribute('edgeColor', new THREE.BufferAttribute(lCol, 3));

  return { pointsGeometry, linesGeometry, nodeCount: nCount, connectionCount: eCount };
}

/**
 * Generates an unmistakable miniature neural world per ProjectPlanetSpec:
 * - Stage 1 (`detailFraction = 0.25`) delivers immediate initial silhouette (< 1ms) on first frame.
 * - Full build (`detailFraction = 1.0`) synthesizes 1,000-1,800 nodes & 2,000-4,000 3-class edges
 *   per Desktop HIGH planet with distinct architectural & biological patterns.
 */
export function buildPlanetNeuralGeometry(
  spec: ProjectPlanetSpec,
  seedOffset: number,
  isMobile: boolean,
  detailFraction = 1.0
): GeneratedPlanetGeometry {
  const rng = makeRng(20261211 ^ (seedOffset * 7919));
  const targetBase = isMobile ? spec.nodeCountMobile : spec.nodeCountDesktop;
  const totalNodes = Math.max(96, Math.round(targetBase * detailFraction));
  const R = spec.radius;

  const cPri = new THREE.Color(spec.primaryColor);
  const cSec = new THREE.Color(spec.secondaryColor);
  const cAcc = new THREE.Color(spec.accentColor);

  const nodes: RawPlanetNode[] = [];
  const edges: RawPlanetEdge[] = [];
  const edgeMap = new Map<number, number>();
  const style: PlanetTopologyStyle = spec.topology;

  const addDirectEdge = (a: number, b: number, cls: EdgeClassCode) => {
    if (a === b) return;
    const lo = a < b ? a : b;
    const hi = a < b ? b : a;
    const key = lo * 16384 + hi;
    const ex = edgeMap.get(key);
    if (ex !== undefined) {
      if (edges[ex][2] < cls) edges[ex][2] = cls;
      return;
    }
    edgeMap.set(key, edges.length);
    edges.push([lo, hi, cls]);
  };

  if (style === 'firewall-shell') {
    // BLACKWALL: Dense protective outer armor mesh + inner defensive stratum + tightly knotted core
    const outerN = Math.round(totalNodes * 0.56);
    const midN = Math.round(totalNodes * 0.16);
    const coreN = Math.max(24, totalNodes - outerN - midN - 36);

    for (let i = 0; i < outerN; i++) {
      addNode(
        nodes,
        spherePoint(i, outerN, R * range(rng, 0.96, 1.02), rng),
        range(rng, 0.0085, 0.017),
        rng() * Math.PI * 2,
        i % 5 === 0 ? cAcc : cPri
      );
    }
    for (let i = 0; i < midN; i++) {
      addNode(
        nodes,
        spherePoint(i, midN, R * range(rng, 0.66, 0.78), rng),
        range(rng, 0.008, 0.015),
        rng() * Math.PI * 2,
        cSec
      );
    }
    for (let i = 0; i < coreN; i++) {
      addNode(
        nodes,
        spherePoint(i, coreN, R * range(rng, 0.18, 0.44), rng),
        range(rng, 0.010, 0.020),
        rng() * Math.PI * 2,
        cSec
      );
    }

    linkSpatialKnn(nodes, edgeMap, edges, rng, 3, 6, R * 0.34, R * 0.25, 0.45);
    const conduitCount = detailFraction < 0.5 ? 6 : 18;
    for (let c = 0; c < conduitCount && outerN > 8 && coreN > 8; c++) {
      const a = pickIndex(rng, outerN);
      const b = outerN + midN + pickIndex(rng, coreN);
      addCurvedConduit(nodes, edgeMap, edges, a, b, 3, R * 0.08, cAcc, rng);
    }
  } else if (style === 'trace-branches') {
    // TRACE: Outer recognizable forensic boundary grid + 8 hubs sprouting complex branching pathways
    const shellN = Math.round(totalNodes * 0.44);
    for (let i = 0; i < shellN; i++) {
      addNode(
        nodes,
        spherePoint(i, shellN, R * range(rng, 0.93, 1.0), rng),
        range(rng, 0.008, 0.015),
        rng() * Math.PI * 2,
        i % 4 === 0 ? cPri : cAcc
      );
    }

    const hubCount = 8;
    const hubs: number[] = [];
    for (let h = 0; h < hubCount; h++) {
      const hp = spherePoint(h, hubCount, R * range(rng, 0.32, 0.82), rng);
      hubs.push(addNode(nodes, hp, 0.024, rng() * Math.PI * 2, cAcc));
    }

    linkSpatialKnn(nodes, edgeMap, edges, rng, 3, 5, R * 0.36, R * 0.26, 0.48);

    const remaining = Math.max(40, totalNodes - nodes.length);
    const branchesPerHub = 5;
    const stepsPerBranch = Math.max(3, Math.floor(remaining / (hubCount * branchesPerHub)));

    for (let h = 0; h < hubCount; h++) {
      for (let b = 0; b < branchesPerHub; b++) {
        let prev = hubs[h];
        const target = spherePoint((h + b * 2 + 1) % hubCount, hubCount, R * range(rng, 0.72, 0.98), rng);
        for (let s = 1; s <= stepsPerBranch; s++) {
          const t = s / stepsPerBranch;
          const pos = new THREE.Vector3().lerpVectors(nodes[hubs[h]].pos, target, t);
          pos.normalize().multiplyScalar(R * (0.48 + 0.48 * Math.sin(t * Math.PI * 0.9)));
          pos.add(new THREE.Vector3((rng() - 0.5) * 0.03, (rng() - 0.5) * 0.03, (rng() - 0.5) * 0.03));
          const col = s % 2 === 0 ? cPri : cSec;
          const cur = addNode(nodes, pos, range(rng, 0.009, 0.018), rng() * Math.PI * 2, col);
          addDirectEdge(prev, cur, b % 2 === 0 ? EDGE_CLASS.ACTIVE_CONDUIT : EDGE_CLASS.STRUCTURAL_PATHWAY);
          prev = cur;
        }
      }
    }
  } else if (style === 'phantom-sparse') {
    // PHANTOM: Irregular fragmented spherical veil with voids + off-center dense concealed core nucleus
    const shellN = Math.round(totalNodes * 0.56);
    const coreN = Math.max(24, totalNodes - shellN);
    for (let i = 0; i < shellN; i++) {
      const p = spherePoint(i, shellN, R * range(rng, 0.90, 1.0), rng);
      // Carve veiled stealth patches while leaving continuous equatorial/polar meridian outline
      if (Math.abs(p.y) < R * 0.42 && Math.sin(p.x * 16.0 + p.z * 11.0) > 0.45 && i % 3 !== 0) {
        p.multiplyScalar(range(rng, 0.52, 0.74));
      }
      addNode(nodes, p, range(rng, 0.0075, 0.0145), rng() * Math.PI * 2, cSec);
    }

    const offset = new THREE.Vector3(R * 0.24, -R * 0.14, R * 0.14);
    for (let i = 0; i < coreN; i++) {
      const p = spherePoint(i, coreN, R * range(rng, 0.16, 0.44), rng).add(offset);
      addNode(nodes, p, range(rng, 0.010, 0.020), rng() * Math.PI * 2, i % 4 === 0 ? cAcc : cPri);
    }

    linkSpatialKnn(nodes, edgeMap, edges, rng, 2, 5, R * 0.36, R * 0.28, 0.42);
    for (let c = 0; c < (detailFraction < 0.5 ? 4 : 12); c++) {
      addCurvedConduit(
        nodes,
        edgeMap,
        edges,
        pickIndex(rng, shellN),
        shellN + pickIndex(rng, coreN),
        3,
        R * 0.05,
        cAcc,
        rng
      );
    }
  } else if (style === 'mirror-bilateral') {
    // MIRROR: Strict symmetrical mirrored hemispheres (outer + inner recursive layers) + axial meridian bridges
    const half = Math.max(24, Math.floor((totalNodes - 24) / 2));
    for (let i = 0; i < half; i++) {
      const th = rng() * Math.PI;
      const ph = Math.acos(2 * rng() - 1);
      const rad = R * (i % 4 === 0 ? range(rng, 0.42, 0.62) : range(rng, 0.92, 1.0));
      const x = Math.abs(Math.sin(ph) * Math.cos(th)) * rad + 0.022;
      const y = Math.cos(ph) * rad;
      const z = Math.sin(ph) * Math.sin(th) * rad;
      const phase = rng() * Math.PI * 2;
      const sz = range(rng, 0.0085, 0.018);

      const leftIdx = addNode(nodes, new THREE.Vector3(x, y, z), sz, phase, i % 3 === 0 ? cAcc : cPri);
      const rightIdx = addNode(nodes, new THREE.Vector3(-x, y, z), sz, phase, cSec);
      if (i % 7 === 0) addDirectEdge(leftIdx, rightIdx, EDGE_CLASS.ACTIVE_CONDUIT);
    }
    linkSpatialKnn(nodes, edgeMap, edges, rng, 3, 5, R * 0.34, R * 0.24, 0.5);
  } else if (style === 'nexaverse-ecosystem') {
    // NEXAVERSE: 7 internal ecosystem sub-clusters nestled inside an outer cosmic spherical web
    const shellN = Math.round(totalNodes * 0.32);
    for (let i = 0; i < shellN; i++) {
      addNode(
        nodes,
        spherePoint(i, shellN, R * range(rng, 0.94, 1.02), rng),
        range(rng, 0.008, 0.015),
        rng() * Math.PI * 2,
        cSec
      );
    }

    const centers = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(R * 0.54, R * 0.24, 0.06),
      new THREE.Vector3(-R * 0.50, -R * 0.22, R * 0.16),
      new THREE.Vector3(0.06, R * 0.44, -R * 0.44),
      new THREE.Vector3(0.08, -R * 0.48, R * 0.38),
      new THREE.Vector3(-R * 0.34, R * 0.34, R * 0.36),
      new THREE.Vector3(R * 0.36, -R * 0.32, -R * 0.38),
    ];
    const clusterStart: number[] = [];
    const per = Math.max(12, Math.floor((totalNodes - shellN - 48) / centers.length));
    const cols = [cPri, cSec, cAcc, cPri, cAcc, cSec, cPri];

    centers.forEach((ctr, cIdx) => {
      clusterStart.push(nodes.length);
      const subRad = cIdx === 0 ? R * 0.32 : R * range(rng, 0.18, 0.28);
      for (let i = 0; i < per; i++) {
        const p = spherePoint(i, per, subRad * range(rng, 0.55, 1.0), rng).add(ctr);
        addNode(nodes, p, range(rng, 0.0085, 0.0175), rng() * Math.PI * 2, cols[cIdx]);
      }
    });

    linkSpatialKnn(nodes, edgeMap, edges, rng, 3, 6, R * 0.30, R * 0.22, 0.45);
    for (let c = 1; c < centers.length; c++) {
      addCurvedConduit(nodes, edgeMap, edges, clusterStart[0], clusterStart[c], 4, R * 0.07, cAcc, rng);
      addCurvedConduit(
        nodes,
        edgeMap,
        edges,
        clusterStart[c],
        clusterStart[(c % (centers.length - 1)) + 1],
        3,
        R * 0.05,
        cPri,
        rng
      );
    }
  } else if (style === 'luvion-seal') {
    // LUVION PORTAL: Dual braided circular seal rings + spherical stardust crust + dense inner matrix
    const ringN = Math.round(totalNodes * 0.46);
    const shellN = Math.round(totalNodes * 0.28);
    const coreN = Math.max(24, totalNodes - ringN - shellN - 24);
    const halfRing = Math.floor(ringN / 2);

    let prevA = -1;
    let prevB = -1;
    for (let i = 0; i < halfRing; i++) {
      const t = (i / halfRing) * Math.PI * 2;
      const jitterR = R * range(rng, 0.94, 1.01);
      const posA = new THREE.Vector3(Math.cos(t) * jitterR, Math.sin(t) * jitterR * 0.34, Math.sin(t) * jitterR * 0.93);
      const curA = addNode(nodes, posA, range(rng, 0.010, 0.018), t, cPri);
      if (prevA >= 0) addDirectEdge(prevA, curA, EDGE_CLASS.STRUCTURAL_PATHWAY);
      prevA = curA;

      const radB = R * range(rng, 0.78, 0.85);
      const posB = new THREE.Vector3(Math.cos(t) * radB * 0.44, Math.sin(t) * radB, Math.cos(t) * radB * 0.89);
      const curB = addNode(nodes, posB, range(rng, 0.010, 0.018), t + 1.1, cSec);
      if (prevB >= 0) addDirectEdge(prevB, curB, EDGE_CLASS.STRUCTURAL_PATHWAY);
      prevB = curB;
    }

    for (let i = 0; i < shellN; i++) {
      addNode(nodes, spherePoint(i, shellN, R * range(rng, 0.90, 0.98), rng), range(rng, 0.007, 0.013), rng() * Math.PI * 2, cSec);
    }
    for (let i = 0; i < coreN; i++) {
      addNode(nodes, spherePoint(i, coreN, R * range(rng, 0.20, 0.44), rng), range(rng, 0.010, 0.018), rng() * Math.PI * 2, cAcc);
    }

    linkSpatialKnn(nodes, edgeMap, edges, rng, 3, 5, R * 0.34, R * 0.24, 0.5);
  } else {
    // Rich differentiated spherical architectures for XADEN, DRISHTI, NEXUME, HARVEY, GENESIS, RED
    const outerShare = style === 'red-core' ? 0.52 : style === 'genesis-bloom' ? 0.48 : 0.62;
    const midShare = style === 'genesis-bloom' ? 0.28 : 0.16;
    const outerN = Math.round(totalNodes * outerShare);
    const midN = Math.round(totalNodes * midShare);
    const innerN = Math.max(24, totalNodes - outerN - midN - 36);

    for (let i = 0; i < outerN; i++) {
      const rFactor = style === 'nexume-compact' ? range(rng, 0.92, 0.98) : range(rng, 0.90, 1.0);
      addNode(
        nodes,
        spherePoint(i, outerN, R * rFactor, rng),
        range(rng, 0.008, 0.016),
        rng() * Math.PI * 2,
        i % 4 === 0 ? cAcc : cPri
      );
    }

    if (style === 'drishti-oculus') {
      // 6 ocular sensor sub-clusters gazing outward from surface
      const oculusAxes = [
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(-1, 0, 0),
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(0, -1, 0),
        new THREE.Vector3(0, 0, 1),
        new THREE.Vector3(0, 0, -1),
      ];
      const perOculus = Math.max(8, Math.floor((midN + innerN) / 6));
      oculusAxes.forEach((ax, aIdx) => {
        const ctr = ax.clone().multiplyScalar(R * 0.62);
        for (let i = 0; i < perOculus; i++) {
          const p = spherePoint(i, perOculus, R * range(rng, 0.14, 0.26), rng).add(ctr);
          addNode(nodes, p, range(rng, 0.009, 0.018), rng() * Math.PI * 2, aIdx % 2 === 0 ? cPri : cSec);
        }
      });
    } else if (style === 'harvey-dual') {
      // Dual internal hemispheres separated along Y axis
      for (let i = 0; i < midN + innerN; i++) {
        const upper = i % 2 === 0;
        const lobeCtr = new THREE.Vector3(0, upper ? R * 0.34 : -R * 0.34, 0);
        const p = spherePoint(i, midN + innerN, R * range(rng, 0.16, 0.42), rng).add(lobeCtr);
        addNode(nodes, p, range(rng, 0.009, 0.019), rng() * Math.PI * 2, upper ? cPri : cSec);
      }
    } else {
      // XADEN, NEXUME, GENESIS, RED mid + inner cortical strata
      for (let i = 0; i < midN; i++) {
        const rMid = style === 'genesis-bloom' ? R * 0.66 : R * range(rng, 0.56, 0.72);
        addNode(nodes, spherePoint(i, midN, rMid, rng), range(rng, 0.0085, 0.016), rng() * Math.PI * 2, cAcc);
      }
      for (let i = 0; i < innerN; i++) {
        const rIn = style === 'red-core' ? R * range(rng, 0.14, 0.38) : R * range(rng, 0.22, 0.46);
        addNode(nodes, spherePoint(i, innerN, rIn, rng), range(rng, 0.010, 0.019), rng() * Math.PI * 2, cSec);
      }
    }

    linkSpatialKnn(nodes, edgeMap, edges, rng, 3, 6, R * 0.34, R * 0.24, 0.48);

    const conduitCount = detailFraction < 0.5 ? 6 : 16;
    for (let k = 0; k < conduitCount && outerN > 6 && nodes.length > outerN + 6; k++) {
      const a = pickIndex(rng, outerN);
      const b = outerN + pickIndex(rng, nodes.length - outerN);
      addCurvedConduit(nodes, edgeMap, edges, a, b, 3, R * 0.06, cAcc, rng);
    }
  }

  return packPlanetBuffers(nodes, edges, rng);
}
