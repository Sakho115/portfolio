import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { ORBIT_RINGS, type ProjectPlanetSpec } from '../lib/config';
import { buildPlanetNeuralGeometry } from '../lib/planetGenerator';
import {
  PLANET_LINES_FRAGMENT,
  PLANET_LINES_VERTEX,
  PLANET_POINTS_FRAGMENT,
  PLANET_POINTS_VERTEX,
} from '../lib/shaders';

export interface NeuralGlobeProps {
  spec: ProjectPlanetSpec;
  index: number;
  isMobile: boolean;
  isSelected: boolean;
  hasSelection: boolean;
  isHovered: boolean;
  reducedMotion: boolean;
  planetPositionsRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
  onSelect: (projectId: string) => void;
  onHover: (projectId: string | null) => void;
}

const _planeEuler = new THREE.Euler();
const _worldPos = new THREE.Vector3();

/**
 * Reusable spherical miniature neural world representing an individual SAKHO115 project.
 * Progressively hydrates from fast initial scaffold to full 1,000-1,800 node / 2,000-4,000 edge detail
 * without blocking initial entry, while amplifying internal illumination when selected.
 */
export const NeuralGlobe: React.FC<NeuralGlobeProps> = React.memo(
  ({
    spec,
    index,
    isMobile,
    isSelected,
    hasSelection,
    isHovered,
    reducedMotion,
    planetPositionsRef,
    onSelect,
    onHover,
  }) => {
    const groupRef = useRef<THREE.Group | null>(null);
    const bodyRef = useRef<THREE.Group | null>(null);
    const { invalidate } = useThree();

    const orbit = ORBIT_RINGS[spec.orbit];
    const orbitRadius = isMobile ? orbit.radiusMobile : orbit.radiusDesktop;

    const angleRef = useRef<number>(spec.initialAngle);
    const orbitSpeedFactorRef = useRef<number>(1.0);
    const highlightRef = useRef<number>(0);
    const opacityScaleRef = useRef<number>(1.0);

    // Stage 1 builds fast initial silhouette immediately; Stage 2 upgrades to full detail lazily across frames
    const [fullDetailReady, setFullDetailReady] = useState<boolean>(
      reducedMotion || isSelected || index < 3
    );

    useEffect(() => {
      if (fullDetailReady) return;
      let raf1 = 0;
      let timerId: number | undefined;

      // Stagger heavy multi-planet tessellation gently across initial frames
      timerId = window.setTimeout(() => {
        raf1 = window.requestAnimationFrame(() => {
          setFullDetailReady(true);
          invalidate();
        });
      }, 28 * Math.max(0, index - 2));

      return () => {
        if (timerId !== undefined) window.clearTimeout(timerId);
        if (raf1) window.cancelAnimationFrame(raf1);
      };
    }, [fullDetailReady, index, invalidate]);

    // If user clicks a planet before stagger reaches it, upgrade immediately
    useEffect(() => {
      if (isSelected && !fullDetailReady) {
        setFullDetailReady(true);
      }
    }, [isSelected, fullDetailReady]);

    const detailFraction = fullDetailReady ? 1.0 : 0.28;

    const { pointsGeometry, linesGeometry } = useMemo(
      () => buildPlanetNeuralGeometry(spec, index + 1, isMobile, detailFraction),
      [spec, index, isMobile, detailFraction]
    );

    const { pointsMaterial, linesMaterial, hitMaterial } = useMemo(() => {
      const pMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uSizeMul: { value: isMobile ? 160 : 205 },
          uHighlight: { value: 0 },
          uOpacityScale: { value: 1 },
          uPulseSpeed: { value: 1.85 },
        },
        vertexShader: PLANET_POINTS_VERTEX,
        fragmentShader: PLANET_POINTS_FRAGMENT,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const lMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uHighlight: { value: 0 },
          uOpacityScale: { value: 1 },
          uSignalColor: { value: new THREE.Color(spec.accentColor) },
        },
        vertexShader: PLANET_LINES_VERTEX,
        fragmentShader: PLANET_LINES_FRAGMENT,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const hitMat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
        colorWrite: false,
      });

      return { pointsMaterial: pMat, linesMaterial: lMat, hitMaterial: hitMat };
    }, [isMobile, spec.accentColor]);

    useEffect(() => {
      return () => {
        pointsGeometry.dispose();
        linesGeometry.dispose();
      };
    }, [pointsGeometry, linesGeometry]);

    useEffect(() => {
      return () => {
        pointsMaterial.dispose();
        linesMaterial.dispose();
        hitMaterial.dispose();
      };
    }, [pointsMaterial, linesMaterial, hitMaterial]);

    useFrame((state, delta) => {
      const grp = groupRef.current;
      const body = bodyRef.current;
      if (!grp || !body) return;

      const dt = Math.min(delta, 0.05);
      const t = state.clock.elapsedTime;
      const lerpRate = reducedMotion ? 1.0 : Math.min(1.0, dt * 4.5);

      const desiredSpeedFactor = isSelected ? 0.0 : isHovered ? 0.25 : 1.0;
      orbitSpeedFactorRef.current +=
        (desiredSpeedFactor - orbitSpeedFactorRef.current) * lerpRate;

      if (!reducedMotion) {
        angleRef.current += orbit.speed * orbitSpeedFactorRef.current * dt;
      }

      const th = angleRef.current;
      _worldPos.set(Math.cos(th) * orbitRadius, 0, Math.sin(th) * orbitRadius);
      _planeEuler.set(orbit.inclinationX, 0, orbit.inclinationZ);
      _worldPos.applyEuler(_planeEuler);
      _worldPos.y += orbit.yOffset;

      grp.position.copy(_worldPos);

      if (!planetPositionsRef.current[spec.projectId]) {
        planetPositionsRef.current[spec.projectId] = new THREE.Vector3();
      }
      planetPositionsRef.current[spec.projectId].copy(_worldPos);

      // Selected globe illuminates richly; unselected dim softly without disappearing
      const desiredHighlight = isSelected ? 1.0 : isHovered ? 0.65 : 0.0;
      const desiredOpacity = isSelected
        ? 1.24
        : isHovered
        ? 1.04
        : hasSelection
        ? 0.34
        : 0.94;

      highlightRef.current += (desiredHighlight - highlightRef.current) * lerpRate;
      opacityScaleRef.current += (desiredOpacity - opacityScaleRef.current) * lerpRate;

      const targetScale = (isMobile ? 0.88 : 1.0) * (isSelected ? 1.26 : isHovered ? 1.12 : 1.0);
      body.scale.setScalar(
        body.scale.x + (targetScale - body.scale.x) * lerpRate
      );
      if (!reducedMotion) {
        body.rotation.y += dt * (isSelected ? 0.34 : 0.16);
        body.rotation.x += dt * (isSelected ? 0.08 : 0.03);
      }

      pointsMaterial.uniforms.uTime.value = t;
      pointsMaterial.uniforms.uHighlight.value = highlightRef.current;
      pointsMaterial.uniforms.uOpacityScale.value = opacityScaleRef.current;

      linesMaterial.uniforms.uTime.value = t;
      linesMaterial.uniforms.uHighlight.value = highlightRef.current;
      linesMaterial.uniforms.uOpacityScale.value = opacityScaleRef.current;
    });

    const handleClick = (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      onSelect(spec.projectId);
    };

    const handleOver = (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      onHover(spec.projectId);
      if (typeof document !== 'undefined') {
        document.body.style.cursor = 'pointer';
      }
    };

    const handleOut = () => {
      onHover(null);
      if (typeof document !== 'undefined') {
        document.body.style.cursor = '';
      }
    };

    return (
      <group ref={groupRef} name={`planet-${spec.projectId}`}>
        <group ref={bodyRef}>
          <lineSegments geometry={linesGeometry} material={linesMaterial} renderOrder={4} />
          <points geometry={pointsGeometry} material={pointsMaterial} renderOrder={5} />
        </group>

        <mesh
          material={hitMaterial}
          onClick={handleClick}
          onPointerOver={handleOver}
          onPointerOut={handleOut}
        >
          <sphereGeometry args={[spec.radius * (isMobile ? 2.15 : 1.75), 14, 12]} />
        </mesh>

        {(isSelected || isHovered) && (
          <Html
            position={[0, spec.radius * 1.48, 0]}
            center
            distanceFactor={8}
            zIndexRange={[15, 0]}
            style={{ pointerEvents: 'none' }}
          >
            <div className="whitespace-nowrap px-2.5 py-1 rounded-full bg-[#09090B]/90 border border-[#B08A42]/65 text-[10px] font-mono tracking-[0.2em] uppercase text-[#E6E1D6] shadow-[0_6px_20px_rgba(0,0,0,0.85)]">
              <span className="text-[#B21F3B] mr-1.5">&bull;</span>
              {spec.label}
            </div>
          </Html>
        )}
      </group>
    );
  }
);

NeuralGlobe.displayName = 'NeuralGlobe';
