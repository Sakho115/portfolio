import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { OBSERVATORY_COLORS, RENDER_CONFIG } from '../lib/config';
import { POINTS_FRAGMENT, POINTS_VERTEX } from '../lib/shaders';
import type { SharedUniforms } from '../lib/uniforms';

interface NeuralPointsProps {
  geometry: THREE.BufferGeometry;
  uniforms: SharedUniforms;
}

/**
 * Renders every skull, eye-rim, teeth, gold crown, and crimson gemstone node in one draw call.
 */
export function NeuralPoints({ geometry, uniforms }: NeuralPointsProps) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          ...uniforms,
          uBaseTint: { value: new THREE.Color(OBSERVATORY_COLORS.boneHighlight) },
          uPointSizeMul: { value: RENDER_CONFIG.pointSizeMultiplier },
          uPointSizeMin: { value: RENDER_CONFIG.pointSizeClamp.min },
          uPointSizeMax: { value: RENDER_CONFIG.pointSizeClamp.max },
        },
        vertexShader: POINTS_VERTEX,
        fragmentShader: POINTS_FRAGMENT,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [uniforms]
  );

  useEffect(() => () => material.dispose(), [material]);

  return (
    <points
      geometry={geometry}
      material={material}
      renderOrder={3}
      frustumCulled={false}
      raycast={() => null}
    />
  );
}
