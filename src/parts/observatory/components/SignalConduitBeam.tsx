import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { EDGE_CLASS, OBSERVATORY_COLORS } from '../lib/config';
import { PLANET_LINES_FRAGMENT, PLANET_LINES_VERTEX } from '../lib/shaders';

interface SignalConduitBeamProps {
  selectedPlanetId: string | null;
  skullPivotRef: React.RefObject<THREE.Group | null>;
  planetPositionsRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
  reducedMotion: boolean;
}

const SEGMENTS = 36;
const STRAND_COUNT = 6;

const _leftBrow = new THREE.Vector3();
const _rightBrow = new THREE.Vector3();
const _glabella = new THREE.Vector3();
const _endWorld = new THREE.Vector3();
const _midWorld = new THREE.Vector3();
const _perp = new THREE.Vector3();
const _upVec = new THREE.Vector3(0, 1, 0);
const _sideAxis = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _pA = new THREE.Vector3();
const _pB = new THREE.Vector3();

/**
 * Multi-strand synaptic conduit connecting the awakened Skull's left/right brow sockets and crown root
 * directly into the selected orbiting Project Globe while carrying high-contrast traveling neural signals.
 */
export const SignalConduitBeam: React.FC<SignalConduitBeamProps> = ({
  selectedPlanetId,
  skullPivotRef,
  planetPositionsRef,
  reducedMotion,
}) => {
  const { geometry, material } = useMemo(() => {
    const vertCount = STRAND_COUNT * SEGMENTS * 2;
    const positions = new Float32Array(vertCount * 3);
    const edgeT = new Float32Array(vertCount);
    const edgeSeed = new Float32Array(vertCount);
    const edgeClass = new Float32Array(vertCount);
    const phase = new Float32Array(vertCount);
    const edgeColor = new Float32Array(vertCount * 3);

    const cRuby = new THREE.Color(OBSERVATORY_COLORS.brightCrimson);
    const cBlue = new THREE.Color(OBSERVATORY_COLORS.signalBlue);
    const cGold = new THREE.Color(OBSERVATORY_COLORS.antiqueGold);
    const cBone = new THREE.Color(OBSERVATORY_COLORS.dimBone);

    let write = 0;
    for (let s = 0; s < STRAND_COUNT; s++) {
      const baseCol =
        s === 0 ? cRuby : s === 1 ? cBlue : s === 2 ? cGold : s === 3 ? cRuby : cBone;
      const cls =
        s < 2
          ? EDGE_CLASS.ACTIVE_CONDUIT
          : s === 2
          ? EDGE_CLASS.STRUCTURAL_PATHWAY
          : EDGE_CLASS.FINE_FILAMENT;

      for (let i = 0; i < SEGMENTS; i++) {
        const t0 = i / SEGMENTS;
        const t1 = (i + 1) / SEGMENTS;

        edgeT[write] = t0;
        edgeT[write + 1] = t1;
        edgeSeed[write] = s * 0.14;
        edgeSeed[write + 1] = s * 0.14;
        edgeClass[write] = cls;
        edgeClass[write + 1] = cls;
        phase[write] = s * 1.1;
        phase[write + 1] = s * 1.1;

        edgeColor[write * 3] = baseCol.r;
        edgeColor[write * 3 + 1] = baseCol.g;
        edgeColor[write * 3 + 2] = baseCol.b;
        edgeColor[(write + 1) * 3] = baseCol.r;
        edgeColor[(write + 1) * 3 + 1] = baseCol.g;
        edgeColor[(write + 1) * 3 + 2] = baseCol.b;
        write += 2;
      }
    }

    const posAttr = new THREE.BufferAttribute(positions, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', posAttr);
    geo.setAttribute('edgeT', new THREE.BufferAttribute(edgeT, 1));
    geo.setAttribute('edgeSeed', new THREE.BufferAttribute(edgeSeed, 1));
    geo.setAttribute('edgeClass', new THREE.BufferAttribute(edgeClass, 1));
    geo.setAttribute('phase', new THREE.BufferAttribute(phase, 1));
    geo.setAttribute('edgeColor', new THREE.BufferAttribute(edgeColor, 3));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uHighlight: { value: 1.0 },
        uOpacityScale: { value: 0.0 },
        uSignalColor: { value: new THREE.Color(OBSERVATORY_COLORS.boneHighlight) },
      },
      vertexShader: PLANET_LINES_VERTEX,
      fragmentShader: PLANET_LINES_FRAGMENT,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    return { geometry: geo, material: mat };
  }, []);

  const opacityRef = useRef(0);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    const targetPos = selectedPlanetId
      ? planetPositionsRef.current[selectedPlanetId]
      : null;
    const skullGroup = skullPivotRef.current;

    const dt = Math.min(delta, 0.05);
    const active = Boolean(targetPos && skullGroup);
    const lerp = reducedMotion ? 1.0 : Math.min(1.0, dt * 5.0);
    opacityRef.current += ((active ? 1.0 : 0.0) - opacityRef.current) * lerp;
    material.uniforms.uOpacityScale.value = opacityRef.current;
    material.uniforms.uTime.value = state.clock.elapsedTime * 1.45;

    if (!targetPos || !skullGroup || opacityRef.current < 0.02) return;

    _leftBrow.set(-0.24, 0.14, 0.68).applyQuaternion(skullGroup.quaternion).add(skullGroup.position);
    _rightBrow.set(0.24, 0.14, 0.68).applyQuaternion(skullGroup.quaternion).add(skullGroup.position);
    _glabella.set(0, 0.30, 0.72).applyQuaternion(skullGroup.quaternion).add(skullGroup.position);
    _endWorld.copy(targetPos);

    _dir.subVectors(_endWorld, _glabella);
    const len = Math.max(_dir.length(), 0.1);
    _dir.divideScalar(len);
    _perp.set(-_dir.z, 0.32, _dir.x).normalize();
    _sideAxis.crossVectors(_dir, _upVec).normalize();

    const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const tClock = reducedMotion ? 0 : state.clock.elapsedTime;

    let write = 0;
    for (let s = 0; s < STRAND_COUNT; s++) {
      const origin = s % 3 === 0 ? _glabella : s % 3 === 1 ? _rightBrow : _leftBrow;
      const archLift = (s - 2.5) * 0.12;
      const waveAmp = s < 3 ? 0.055 : 0.085;

      _midWorld
        .addVectors(origin, _endWorld)
        .multiplyScalar(0.5)
        .addScaledVector(_perp, archLift);
      _midWorld.y += 0.22 + Math.abs(archLift) * 0.45;

      for (let i = 0; i < SEGMENTS; i++) {
        const u0 = i / SEGMENTS;
        const u1 = (i + 1) / SEGMENTS;

        const evalPt = (u: number, out: THREE.Vector3) => {
          const inv = 1 - u;
          out
            .set(0, 0, 0)
            .addScaledVector(origin, inv * inv)
            .addScaledVector(_midWorld, 2 * inv * u)
            .addScaledVector(_endWorld, u * u);
          const env = Math.sin(u * Math.PI);
          const helix = Math.sin(u * 11.0 - tClock * 2.4 + s * 1.45) * waveAmp * env;
          const vLift = Math.cos(u * 8.5 - tClock * 1.9 + s * 1.8) * (waveAmp * 0.48) * env;
          out.addScaledVector(_perp, helix).addScaledVector(_sideAxis, vLift);
        };

        evalPt(u0, _pA);
        evalPt(u1, _pB);

        arr[write] = _pA.x;
        arr[write + 1] = _pA.y;
        arr[write + 2] = _pA.z;
        arr[write + 3] = _pB.x;
        arr[write + 4] = _pB.y;
        arr[write + 5] = _pB.z;
        write += 6;
      }
    }

    posAttr.needsUpdate = true;
  });

  return <lineSegments geometry={geometry} material={material} renderOrder={6} frustumCulled={false} raycast={() => null} />;
};
