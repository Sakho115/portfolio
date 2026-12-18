import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { OBSERVATORY_COLORS, OBSERVATORY_MOOD } from '../lib/config';
import { NEBULA_FRAGMENT, NEBULA_VERTEX } from '../lib/shaders';

const SHELL_RADIUS = 45;

interface NebulaBackdropProps {
  reducedMotion: boolean;
}

export function NebulaBackdrop({ reducedMotion }: NebulaBackdropProps) {
  const elapsed = useRef(0);

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.SphereGeometry(SHELL_RADIUS, 28, 20);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: OBSERVATORY_MOOD.nebula.intensity },
        uColorNebula: { value: new THREE.Color(OBSERVATORY_COLORS.nebula) },
        uColorOuter: { value: new THREE.Color(OBSERVATORY_COLORS.crimson) },
      },
      vertexShader: NEBULA_VERTEX,
      fragmentShader: NEBULA_FRAGMENT,
      side: THREE.BackSide,
      depthWrite: false,
    });
    return { geometry: geo, material: mat };
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material]
  );

  useFrame((_, delta) => {
    if (reducedMotion) return;
    elapsed.current += Math.min(delta, 0.05) * OBSERVATORY_MOOD.nebula.speed;
    material.uniforms.uTime.value = elapsed.current;
  });

  return (
    <mesh
      geometry={geometry}
      material={material}
      renderOrder={-2}
      frustumCulled={false}
      raycast={() => null}
    />
  );
}
