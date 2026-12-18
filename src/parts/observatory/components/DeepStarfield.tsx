import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CLOUD_SEED, OBSERVATORY_COLORS, RENDER_CONFIG } from '../lib/config';
import { makeRng, range } from '../lib/random';
import { STARFIELD_FRAGMENT, STARFIELD_VERTEX } from '../lib/shaders';

interface DeepStarfieldProps {
  count: number;
  reducedMotion?: boolean;
}

/**
 * Depth-attenuated deep cosmic particle environment (3,000-5,000 subtle specks on HIGH).
 * Varies particle sizes, calm brightness, and obsidian/bone/crimson undertones without stealing focus.
 */
export function DeepStarfield({ count, reducedMotion = false }: DeepStarfieldProps) {
  const { geometry, material } = useMemo(() => {
    const rng = makeRng(CLOUD_SEED ^ 0x1f83d9ab);
    const { starDistance } = RENDER_CONFIG;

    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const lums = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    const cCool = new THREE.Color(OBSERVATORY_COLORS.stars);
    const cBone = new THREE.Color('#786D5B');
    const cCrimson = new THREE.Color('#5A1A26');

    for (let i = 0; i < count; i++) {
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      const radius = range(rng, starDistance.min, starDistance.max);

      const i3 = i * 3;
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      sizes[i] = range(rng, 0.55, 1.55);
      phases[i] = rng() * Math.PI * 2;
      lums[i] = range(rng, 0.14, 0.42);

      const roll = rng();
      const col = roll < 0.72 ? cCool : roll < 0.92 ? cBone : cCrimson;
      colors[i3] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('phase', new THREE.BufferAttribute(phases, 1));
    geo.setAttribute('lum', new THREE.BufferAttribute(lums, 1));
    geo.setAttribute('starColor', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uSizeMul: { value: 64.0 },
      },
      vertexShader: STARFIELD_VERTEX,
      fragmentShader: STARFIELD_FRAGMENT,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    return { geometry: geo, material: mat };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    if (!reducedMotion) {
      material.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return <points geometry={geometry} material={material} raycast={() => null} renderOrder={1} />;
}
