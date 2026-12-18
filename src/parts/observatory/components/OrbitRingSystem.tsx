import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { OBSERVATORY_COLORS, ORBIT_RINGS, type OrbitTier } from '../lib/config';
import { makeRng, range } from '../lib/random';
import {
  ORBIT_PULSE_FRAGMENT,
  ORBIT_PULSE_VERTEX,
  STARFIELD_FRAGMENT,
  STARFIELD_VERTEX,
} from '../lib/shaders';

interface OrbitRingSystemProps {
  isMobile: boolean;
  orbitalParticleCount: number;
  activeOrbit: OrbitTier | null;
  reducedMotion: boolean;
}

const SEGMENTS = 160;

/**
 * Renders three delicate inclined orbital trajectories with traveling gravitational signal pulses,
 * secondary orbiting dust particles, and sparse tangent trail wisps—visually secondary to the skull.
 */
export const OrbitRingSystem: React.FC<OrbitRingSystemProps> = ({
  isMobile,
  orbitalParticleCount,
  activeOrbit,
  reducedMotion,
}) => {
  const dustGroupRefs = useRef<Record<OrbitTier, THREE.Group | null>>({
    inner: null,
    middle: null,
    outer: null,
  });

  const rings = useMemo(() => {
    const entries = Object.values(ORBIT_RINGS);
    const pt = new THREE.Vector3();

    return entries.map((spec, tierIdx) => {
      const rng = makeRng(0x63a91c ^ ((tierIdx + 1) * 4999));
      const r = isMobile ? spec.radiusMobile : spec.radiusDesktop;

      // 1. Inclined elliptical/circular orbital path with normalized angle for traveling signal pulses
      const pathPositions = new Float32Array((SEGMENTS + 1) * 3);
      const angleNorm = new Float32Array(SEGMENTS + 1);
      for (let i = 0; i <= SEGMENTS; i++) {
        const u = i / SEGMENTS;
        const th = u * Math.PI * 2;
        pt.set(Math.cos(th) * r, 0, Math.sin(th) * r);
        pathPositions[i * 3] = pt.x;
        pathPositions[i * 3 + 1] = pt.y;
        pathPositions[i * 3 + 2] = pt.z;
        angleNorm[i] = u;
      }

      const pathGeo = new THREE.BufferGeometry();
      pathGeo.setAttribute('position', new THREE.BufferAttribute(pathPositions, 3));
      pathGeo.setAttribute('angleNorm', new THREE.BufferAttribute(angleNorm, 1));

      const baseHex =
        spec.tier === 'inner'
          ? OBSERVATORY_COLORS.crimson
          : spec.tier === 'middle'
          ? OBSERVATORY_COLORS.darkGold
          : OBSERVATORY_COLORS.signalBlue;
      const pulseHex =
        spec.tier === 'inner'
          ? OBSERVATORY_COLORS.brightCrimson
          : spec.tier === 'middle'
          ? OBSERVATORY_COLORS.antiqueGold
          : OBSERVATORY_COLORS.boneHighlight;

      const baseOpacity =
        spec.tier === 'inner' ? 0.22 : spec.tier === 'middle' ? 0.18 : 0.14;

      const pathMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSpeed: { value: spec.speed * 0.28 },
          uBaseOpacity: { value: baseOpacity },
          uColor: { value: new THREE.Color(baseHex) },
          uPulseColor: { value: new THREE.Color(pulseHex) },
        },
        vertexShader: ORBIT_PULSE_VERTEX,
        fragmentShader: ORBIT_PULSE_FRAGMENT,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      // 2. Secondary orbiting micro-particles scattered softly in radial & vertical ribbon along ring
      const pCount = Math.max(24, Math.round(orbitalParticleCount * (0.85 + tierIdx * 0.22)));
      const pPos = new Float32Array(pCount * 3);
      const pSize = new Float32Array(pCount);
      const pPhase = new Float32Array(pCount);
      const pLum = new Float32Array(pCount);
      const pCol = new Float32Array(pCount * 3);

      const cPrimary = new THREE.Color(baseHex);
      const cBone = new THREE.Color(OBSERVATORY_COLORS.dimBone);

      for (let i = 0; i < pCount; i++) {
        const th = rng() * Math.PI * 2;
        const rJitter = r + range(rng, -0.14, 0.14);
        const yJitter = range(rng, -0.045, 0.045);

        pPos[i * 3] = Math.cos(th) * rJitter;
        pPos[i * 3 + 1] = yJitter;
        pPos[i * 3 + 2] = Math.sin(th) * rJitter;
        pSize[i] = range(rng, 0.65, 1.45);
        pPhase[i] = rng() * Math.PI * 2;
        pLum[i] = range(rng, 0.14, 0.42);

        const col = rng() < 0.72 ? cPrimary : cBone;
        pCol[i * 3] = col.r;
        pCol[i * 3 + 1] = col.g;
        pCol[i * 3 + 2] = col.b;
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      particleGeo.setAttribute('size', new THREE.BufferAttribute(pSize, 1));
      particleGeo.setAttribute('phase', new THREE.BufferAttribute(pPhase, 1));
      particleGeo.setAttribute('lum', new THREE.BufferAttribute(pLum, 1));
      particleGeo.setAttribute('starColor', new THREE.BufferAttribute(pCol, 3));

      const particleMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSizeMul: { value: isMobile ? 42 : 52 },
        },
        vertexShader: STARFIELD_VERTEX,
        fragmentShader: STARFIELD_FRAGMENT,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      // 3. Sparse delicate tangent filament trail arcs along orbit ribbon
      const wispCount = isMobile ? 16 : 32;
      const trailPositions = new Float32Array(wispCount * 6);
      for (let w = 0; w < wispCount; w++) {
        const th0 = rng() * Math.PI * 2;
        const arcSpan = range(rng, 0.04, 0.14);
        const rArc = r + range(rng, -0.09, 0.09);
        const yArc = range(rng, -0.025, 0.025);
        const w6 = w * 6;
        trailPositions[w6] = Math.cos(th0) * rArc;
        trailPositions[w6 + 1] = yArc;
        trailPositions[w6 + 2] = Math.sin(th0) * rArc;
        trailPositions[w6 + 3] = Math.cos(th0 + arcSpan) * rArc;
        trailPositions[w6 + 4] = yArc;
        trailPositions[w6 + 5] = Math.sin(th0 + arcSpan) * rArc;
      }
      const trailGeo = new THREE.BufferGeometry();
      trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
      const trailMat = new THREE.LineBasicMaterial({
        color: new THREE.Color(baseHex),
        transparent: true,
        opacity: baseOpacity * 0.65,
        depthWrite: false,
      });

      return {
        spec,
        baseOpacity,
        pathGeo,
        pathMat,
        particleGeo,
        particleMat,
        trailGeo,
        trailMat,
      };
    });
  }, [isMobile, orbitalParticleCount]);

  useEffect(() => {
    return () => {
      rings.forEach(({ pathGeo, pathMat, particleGeo, particleMat, trailGeo, trailMat }) => {
        pathGeo.dispose();
        pathMat.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        trailGeo.dispose();
        trailMat.dispose();
      });
    };
  }, [rings]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    for (let i = 0; i < rings.length; i++) {
      const ring = rings[i];
      const targetOpacity = activeOrbit
        ? activeOrbit === ring.spec.tier
          ? ring.baseOpacity * 1.65
          : ring.baseOpacity * 0.55
        : ring.baseOpacity;

      ring.pathMat.uniforms.uTime.value = t;
      ring.pathMat.uniforms.uBaseOpacity.value +=
        (targetOpacity - ring.pathMat.uniforms.uBaseOpacity.value) * Math.min(1, dt * 4);
      ring.particleMat.uniforms.uTime.value = t;
      ring.trailMat.opacity = ring.pathMat.uniforms.uBaseOpacity.value * 0.72;

      const dustGrp = dustGroupRefs.current[ring.spec.tier];
      if (dustGrp && !reducedMotion) {
        dustGrp.rotation.y += ring.spec.speed * 0.52 * dt;
      }
    }
  });

  return (
    <group name="orbital-trajectories" raycast={() => null}>
      {rings.map(({ spec, pathGeo, pathMat, particleGeo, particleMat, trailGeo, trailMat }) => (
        <group
          key={spec.tier}
          position={[0, spec.yOffset, 0]}
          rotation={[spec.inclinationX, 0, spec.inclinationZ]}
        >
          <lineLoop geometry={pathGeo} material={pathMat} renderOrder={2} />
          <group
            ref={(el) => {
              dustGroupRefs.current[spec.tier] = el;
            }}
          >
            <lineSegments geometry={trailGeo} material={trailMat} renderOrder={2} />
            <points geometry={particleGeo} material={particleMat} renderOrder={3} />
          </group>
        </group>
      ))}
    </group>
  );
};
