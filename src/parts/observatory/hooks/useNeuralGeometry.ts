import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import type { ObservatoryAssetBundle } from '../assets/assetSpec';
import {
  CLOUD_SEED,
  LAYER_ALPHAS,
  type ObservatoryDensityProfile,
  type RegionCode,
} from '../lib/config';
import {
  generateSkullNeuralGraph,
  UNREACHABLE,
  type Adjacency,
  type Connection,
} from '../lib/neuralCloud';
import { makeRng } from '../lib/random';

export interface NeuralGeometry {
  pointsGeometry: THREE.BufferGeometry;
  linesGeometry: THREE.BufferGeometry;
  adjacency: Adjacency;
  connections: Connection[];
  regionSeeds: Record<RegionCode, number[]>;
  eyeRimSeeds: number[];
  nodeCount: number;
  connectionCount: number;
  hops: Float32Array;
  syncHops: () => void;
}

/**
 * Builds dense multi-scale node-only Skull & Gothic Crown BufferGeometries using the
 * hidden GLB assets strictly as geometric surface sampling references.
 */
export function useNeuralGeometry(
  assets: ObservatoryAssetBundle | null,
  densityProfile: ObservatoryDensityProfile
): NeuralGeometry | null {
  const geometry = useMemo<NeuralGeometry | null>(() => {
    if (!assets) return null;

    const { nodes, connections, adjacency, regionSeeds, eyeRimSeeds } =
      generateSkullNeuralGraph(assets.skull, assets.crown, densityProfile, CLOUD_SEED);
    const rng = makeRng(CLOUD_SEED ^ 0x9e3779b9);

    const nCount = nodes.length;
    const positions = new Float32Array(nCount * 3);
    const normals = new Float32Array(nCount * 3);
    const sizes = new Float32Array(nCount);
    const alphas = new Float32Array(nCount);
    const phases = new Float32Array(nCount);
    const regions = new Float32Array(nCount);
    const roles = new Float32Array(nCount);
    const isCrownArr = new Float32Array(nCount);
    const hops = new Float32Array(nCount).fill(UNREACHABLE);

    for (let i = 0; i < nCount; i++) {
      const node = nodes[i];
      const i3 = i * 3;
      positions[i3] = node.position.x;
      positions[i3 + 1] = node.position.y;
      positions[i3 + 2] = node.position.z;

      normals[i3] = node.normal.x;
      normals[i3 + 1] = node.normal.y;
      normals[i3 + 2] = node.normal.z;

      sizes[i] = node.size;
      alphas[i] = LAYER_ALPHAS[node.layer] ?? LAYER_ALPHAS[2];
      phases[i] = node.phase;
      regions[i] = node.region;
      roles[i] = node.role;
      isCrownArr[i] = node.isCrown ? 1.0 : 0.0;
    }

    const pointHopAttr = new THREE.BufferAttribute(hops, 1);
    pointHopAttr.setUsage(THREE.DynamicDrawUsage);

    const pointsGeometry = new THREE.BufferGeometry();
    pointsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeometry.setAttribute('surfaceNormal', new THREE.BufferAttribute(normals, 3));
    pointsGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    pointsGeometry.setAttribute('alpha', new THREE.BufferAttribute(alphas, 1));
    pointsGeometry.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
    pointsGeometry.setAttribute('nodeRegion', new THREE.BufferAttribute(regions, 1));
    pointsGeometry.setAttribute('nodeRole', new THREE.BufferAttribute(roles, 1));
    pointsGeometry.setAttribute('isCrown', new THREE.BufferAttribute(isCrownArr, 1));
    pointsGeometry.setAttribute('hop', pointHopAttr);

    const eCount = connections.length;
    const edgeEndpoints = new Int32Array(eCount * 2);
    const linePositions = new Float32Array(eCount * 6);
    const lineNormals = new Float32Array(eCount * 6);
    const lineAlphas = new Float32Array(eCount * 2);
    const lineT = new Float32Array(eCount * 2);
    const lineSeeds = new Float32Array(eCount * 2);
    const lineClassArr = new Float32Array(eCount * 2);
    const lineRegions = new Float32Array(eCount * 2);
    const lineRoles = new Float32Array(eCount * 2);
    const lineIsCrown = new Float32Array(eCount * 2);
    const lineHops = new Float32Array(eCount * 2).fill(UNREACHABLE);

    for (let i = 0; i < eCount; i++) {
      const a = connections[i][0];
      const b = connections[i][1];
      const edgeClass = connections[i][2];
      const nA = nodes[a];
      const nB = nodes[b];

      const i2 = i * 2;
      const i6 = i * 6;
      edgeEndpoints[i2] = a;
      edgeEndpoints[i2 + 1] = b;

      linePositions[i6] = nA.position.x;
      linePositions[i6 + 1] = nA.position.y;
      linePositions[i6 + 2] = nA.position.z;
      linePositions[i6 + 3] = nB.position.x;
      linePositions[i6 + 4] = nB.position.y;
      linePositions[i6 + 5] = nB.position.z;

      lineNormals[i6] = nA.normal.x;
      lineNormals[i6 + 1] = nA.normal.y;
      lineNormals[i6 + 2] = nA.normal.z;
      lineNormals[i6 + 3] = nB.normal.x;
      lineNormals[i6 + 4] = nB.normal.y;
      lineNormals[i6 + 5] = nB.normal.z;

      const dist = nA.position.distanceTo(nB.position);
      const isCrownEdge = nA.isCrown || nB.isCrown;
      const baseAlpha = isCrownEdge
        ? 0.74
        : Math.max(0.28, 0.72 - dist * 1.15);
      lineAlphas[i2] = baseAlpha;
      lineAlphas[i2 + 1] = baseAlpha;

      lineT[i2] = 0;
      lineT[i2 + 1] = 1;

      const seed = rng();
      lineSeeds[i2] = seed;
      lineSeeds[i2 + 1] = seed;

      lineClassArr[i2] = edgeClass;
      lineClassArr[i2 + 1] = edgeClass;

      lineRegions[i2] = nA.region;
      lineRegions[i2 + 1] = nB.region;

      lineRoles[i2] = nA.role;
      lineRoles[i2 + 1] = nB.role;

      lineIsCrown[i2] = nA.isCrown ? 1.0 : 0.0;
      lineIsCrown[i2 + 1] = nB.isCrown ? 1.0 : 0.0;
    }

    const lineHopAttr = new THREE.BufferAttribute(lineHops, 1);
    lineHopAttr.setUsage(THREE.DynamicDrawUsage);

    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    linesGeometry.setAttribute('surfaceNormal', new THREE.BufferAttribute(lineNormals, 3));
    linesGeometry.setAttribute('alpha', new THREE.BufferAttribute(lineAlphas, 1));
    linesGeometry.setAttribute('edgeT', new THREE.BufferAttribute(lineT, 1));
    linesGeometry.setAttribute('edgeSeed', new THREE.BufferAttribute(lineSeeds, 1));
    linesGeometry.setAttribute('edgeClass', new THREE.BufferAttribute(lineClassArr, 1));
    linesGeometry.setAttribute('nodeRegion', new THREE.BufferAttribute(lineRegions, 1));
    linesGeometry.setAttribute('nodeRole', new THREE.BufferAttribute(lineRoles, 1));
    linesGeometry.setAttribute('isCrown', new THREE.BufferAttribute(lineIsCrown, 1));
    linesGeometry.setAttribute('hop', lineHopAttr);

    const syncHops = () => {
      for (let i = 0; i < eCount; i++) {
        const i2 = i * 2;
        const hopA = hops[edgeEndpoints[i2]];
        const hopB = hops[edgeEndpoints[i2 + 1]];
        const unreachable = hopA >= UNREACHABLE || hopB >= UNREACHABLE;
        lineHops[i2] = unreachable ? UNREACHABLE : hopA;
        lineHops[i2 + 1] = unreachable ? UNREACHABLE : hopB;
      }
      pointHopAttr.needsUpdate = true;
      lineHopAttr.needsUpdate = true;
    };

    return {
      pointsGeometry,
      linesGeometry,
      adjacency,
      connections,
      regionSeeds,
      eyeRimSeeds,
      nodeCount: nCount,
      connectionCount: eCount,
      hops,
      syncHops,
    };
  }, [assets, densityProfile]);

  useEffect(() => {
    if (!geometry) return;
    const { pointsGeometry, linesGeometry } = geometry;
    return () => {
      pointsGeometry.dispose();
      linesGeometry.dispose();
    };
  }, [geometry]);

  return geometry;
}
