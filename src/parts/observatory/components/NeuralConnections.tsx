import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { OBSERVATORY_COLORS, OBSERVATORY_MOOD } from '../lib/config';
import { CONNECTIONS_FRAGMENT, CONNECTIONS_VERTEX } from '../lib/shaders';
import type { SharedUniforms } from '../lib/uniforms';

interface NeuralConnectionsProps {
  geometry: THREE.BufferGeometry;
  uniforms: SharedUniforms;
}

/**
 * Renders all surface-aware skull & crown neural edges in a single batched draw call,
 * sharing vertex displacement strictly with NeuralPoints.
 */
export function NeuralConnections({ geometry, uniforms }: NeuralConnectionsProps) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          ...uniforms,
          uBaseTint: { value: new THREE.Color('#8A2138') },
          uSignalSpeed: { value: OBSERVATORY_MOOD.signal.speed },
          uSignalSharpness: { value: OBSERVATORY_MOOD.signal.sharpness },
          uSignalTail: { value: OBSERVATORY_MOOD.signal.tailFalloff },
          uSignalDensity: { value: OBSERVATORY_MOOD.signal.density },
          uSignalBrightness: { value: OBSERVATORY_MOOD.signal.brightness },
        },
        vertexShader: CONNECTIONS_VERTEX,
        fragmentShader: CONNECTIONS_FRAGMENT,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [uniforms]
  );

  useEffect(() => () => material.dispose(), [material]);

  return (
    <lineSegments
      geometry={geometry}
      material={material}
      renderOrder={2}
      frustumCulled={false}
      raycast={() => null}
    />
  );
}
