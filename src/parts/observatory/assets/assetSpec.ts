import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';

/**
 * Explicit Asset Contract for THE CROWNED REMNANT Observatory.
 * Supports direct replacement of either GLB with externally sculpted Blender/ZBrush exports
 * following the canonical Y-up, +Z forward coordinate convention.
 */
export const OBSERVATORY_MODEL_PATHS = {
  skull: '/assets/models/anatomical-skull.glb',
  crown: '/assets/models/gothic-crown.glb',
} as const;

export interface ObservatoryAssetSpec {
  id: 'anatomical-skull' | 'gothic-crown';
  path: string;
  coordinateConvention: string;
  expectedSubMeshes: readonly string[];
  targetHeightUnits: number;
  licenseAndSource: string;
}

export const SKULL_ASSET_SPEC: ObservatoryAssetSpec = {
  id: 'anatomical-skull',
  path: OBSERVATORY_MODEL_PATHS.skull,
  coordinateConvention: 'Y-up, +Z frontal face, origin centered at anatomical pivot',
  expectedSubMeshes: ['skull_cranium', 'skull_mandible', 'skull_teeth'],
  targetHeightUnits: 2.02,
  licenseAndSource:
    'Author-synthesized manifold anatomical SDF mesh generated in workspace (open internal asset; drop-in external GLB supported)',
};

export const CROWN_ASSET_SPEC: ObservatoryAssetSpec = {
  id: 'gothic-crown',
  path: OBSERVATORY_MODEL_PATHS.crown,
  coordinateConvention: 'Y-up, +Z frontal spire crest, aligned around upper cranium rim',
  expectedSubMeshes: [
    'crown_gold_circlet',
    'crown_gothic_arches',
    'crown_crimson_gemstones',
  ],
  targetHeightUnits: 0.85,
  licenseAndSource:
    'Author-synthesized gothic royal crown mesh generated in workspace (open internal asset; drop-in external GLB supported)',
};

export interface LoadedSkullParts {
  craniumGeometries: THREE.BufferGeometry[];
  mandibleGeometries: THREE.BufferGeometry[];
  teethGeometries: THREE.BufferGeometry[];
  boundingBox: THREE.Box3;
  sourceGenerator: string;
}

export interface LoadedCrownParts {
  circletGeometries: THREE.BufferGeometry[];
  archGeometries: THREE.BufferGeometry[];
  gemstoneGeometries: THREE.BufferGeometry[];
  boundingBox: THREE.Box3;
  sourceGenerator: string;
}

export interface ObservatoryAssetBundle {
  skull: LoadedSkullParts;
  crown: LoadedCrownParts;
}

function collectMeshGeometries(root: THREE.Object3D): Array<{ name: string; geometry: THREE.BufferGeometry }> {
  root.updateMatrixWorld(true);
  const collected: Array<{ name: string; geometry: THREE.BufferGeometry }> = [];

  root.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh) || !obj.geometry) return;
    const raw = obj.geometry as THREE.BufferGeometry;
    // Clone geometry baked into root space so sampler & renderer share identical coordinates
    const geo = raw.index ? raw.toNonIndexed() : raw.clone();
    geo.applyMatrix4(obj.matrixWorld);
    if (!geo.attributes.normal) {
      geo.computeVertexNormals();
    }
    geo.computeBoundingBox();
    collected.push({ name: obj.name.toLowerCase(), geometry: geo });
  });

  return collected;
}

function normalizeCollectionIfExternal(
  parts: Array<{ name: string; geometry: THREE.BufferGeometry }>,
  generator: string,
  targetHeight: number,
  targetCenter: THREE.Vector3
): THREE.Box3 {
  const isInternalSignedAsset = generator.includes('SAKHO115 Observatory');
  const combined = new THREE.Box3();
  parts.forEach((p) => {
    p.geometry.computeBoundingBox();
    if (p.geometry.boundingBox) combined.union(p.geometry.boundingBox);
  });

  if (isInternalSignedAsset || combined.isEmpty()) {
    return combined;
  }

  // External drop-in GLB fallback normalization: align center & unit height cleanly
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  combined.getSize(size);
  combined.getCenter(center);

  const scale = size.y > 1e-4 ? targetHeight / size.y : 1.0;
  const mat = new THREE.Matrix4()
    .makeTranslation(targetCenter.x, targetCenter.y, targetCenter.z)
    .multiply(new THREE.Matrix4().makeScale(scale, scale, scale))
    .multiply(new THREE.Matrix4().makeTranslation(-center.x, -center.y, -center.z));

  const normalizedBox = new THREE.Box3();
  parts.forEach((p) => {
    p.geometry.applyMatrix4(mat);
    p.geometry.computeBoundingBox();
    if (p.geometry.boundingBox) normalizedBox.union(p.geometry.boundingBox);
  });
  return normalizedBox;
}

function loadGltfAsync(loader: GLTFLoader, url: string, signal?: AbortSignal): Promise<GLTF> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }

    const onAbort = () => reject(new DOMException('Aborted', 'AbortError'));
    signal?.addEventListener('abort', onAbort, { once: true });

    loader.load(
      url,
      (gltf) => {
        signal?.removeEventListener('abort', onAbort);
        resolve(gltf);
      },
      undefined,
      (err) => {
        signal?.removeEventListener('abort', onAbort);
        reject(err);
      }
    );
  });
}

export async function loadObservatoryAssets(
  signal?: AbortSignal
): Promise<ObservatoryAssetBundle> {
  const loader = new GLTFLoader();
  const [skullGltf, crownGltf] = await Promise.all([
    loadGltfAsync(loader, OBSERVATORY_MODEL_PATHS.skull, signal),
    loadGltfAsync(loader, OBSERVATORY_MODEL_PATHS.crown, signal),
  ]);

  const skullGen = String(skullGltf.asset?.generator ?? 'external');
  const crownGen = String(crownGltf.asset?.generator ?? 'external');

  const skullCollected = collectMeshGeometries(skullGltf.scene);
  const skullBox = normalizeCollectionIfExternal(
    skullCollected,
    skullGen,
    SKULL_ASSET_SPEC.targetHeightUnits,
    new THREE.Vector3(0, 0.05, 0)
  );

  const craniumGeometries: THREE.BufferGeometry[] = [];
  const mandibleGeometries: THREE.BufferGeometry[] = [];
  const teethGeometries: THREE.BufferGeometry[] = [];

  for (const item of skullCollected) {
    if (item.name.includes('mandible') || item.name.includes('jaw')) {
      mandibleGeometries.push(item.geometry);
    } else if (item.name.includes('teeth') || item.name.includes('tooth')) {
      teethGeometries.push(item.geometry);
    } else {
      craniumGeometries.push(item.geometry);
    }
  }

  // Fallback for single-mesh external skull GLB: place in cranium slot
  if (craniumGeometries.length === 0 && skullCollected.length > 0) {
    craniumGeometries.push(skullCollected[0].geometry);
  }

  const crownCollected = collectMeshGeometries(crownGltf.scene);
  const crownBox = normalizeCollectionIfExternal(
    crownCollected,
    crownGen,
    CROWN_ASSET_SPEC.targetHeightUnits,
    new THREE.Vector3(0, skullBox.max.y - 0.14, -0.05)
  );

  const circletGeometries: THREE.BufferGeometry[] = [];
  const archGeometries: THREE.BufferGeometry[] = [];
  const gemstoneGeometries: THREE.BufferGeometry[] = [];

  for (const item of crownCollected) {
    if (item.name.includes('gem') || item.name.includes('ruby')) {
      gemstoneGeometries.push(item.geometry);
    } else if (item.name.includes('arch') || item.name.includes('spire')) {
      archGeometries.push(item.geometry);
    } else {
      circletGeometries.push(item.geometry);
    }
  }

  if (circletGeometries.length === 0 && crownCollected.length > 0) {
    circletGeometries.push(crownCollected[0].geometry);
  }

  return {
    skull: {
      craniumGeometries,
      mandibleGeometries,
      teethGeometries,
      boundingBox: skullBox,
      sourceGenerator: skullGen,
    },
    crown: {
      circletGeometries,
      archGeometries,
      gemstoneGeometries,
      boundingBox: crownBox,
      sourceGenerator: crownGen,
    },
  };
}

export function disposeObservatoryAssets(bundle: ObservatoryAssetBundle | null): void {
  if (!bundle) return;
  const all = [
    ...bundle.skull.craniumGeometries,
    ...bundle.skull.mandibleGeometries,
    ...bundle.skull.teethGeometries,
    ...bundle.crown.circletGeometries,
    ...bundle.crown.archGeometries,
    ...bundle.crown.gemstoneGeometries,
  ];
  for (const geo of all) {
    geo.dispose();
  }
}
