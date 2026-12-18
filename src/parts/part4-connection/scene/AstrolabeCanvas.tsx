import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { getProject } from '@theatre/core';
import gsap from 'gsap';
import * as THREE from 'three';
import type { AdaptiveProfile } from '@/shared/performance/QualityTierContext';
import { AstrolabeFallback } from '../components/AstrolabeFallback';

const LazyAstrolabeBloomPass = React.lazy(() => import('./AstrolabeBloomPass'));

export interface AstrolabeCanvasProps {
  focusPole: 'human' | 'equilibrium' | 'skeleton';
  allowPostprocessing: boolean;
  adaptiveProfile?: AdaptiveProfile;
  maxDpr: [number, number];
  inView: boolean;
  isTabHidden?: boolean;
}

interface DragOrbitState {
  yaw: number;
  pitch: number;
  dragging: boolean;
}

const CONVERGENCE_THEATRE_STATE = {
  definitionVersion: '0.4.0',
  revisionHistory: ['sakho115-conv-1'],
  sheetsById: {
    Equilibrium_Sequence: {
      staticOverrides: {
        byObject: {},
      },
      sequence: {
        type: 'PositionalSequence',
        length: 4,
        subUnitsPerUnit: 30,
        tracksByObject: {
          AstrolabeRig: {
            trackIdByPropPath: {
              '["cameraY"]': 't-camY',
              '["cameraZ"]': 't-camZ',
              '["poleYaw"]': 't-yaw',
              '["ringSpread"]': 't-spread',
              '["emberIntensity"]': 't-ember',
            },
            trackData: {
              't-camY': {
                type: 'BasicKeyframedTrack',
                keyframes: [
                  { id: 'k1', position: 0, value: 0.24, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                  { id: 'k2', position: 2, value: 0.0, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                  { id: 'k3', position: 4, value: -0.22, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                ],
              },
              't-camZ': {
                type: 'BasicKeyframedTrack',
                keyframes: [
                  { id: 'k4', position: 0, value: 5.05, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                  { id: 'k5', position: 2, value: 5.25, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                  { id: 'k6', position: 4, value: 4.88, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                ],
              },
              't-yaw': {
                type: 'BasicKeyframedTrack',
                keyframes: [
                  { id: 'k7', position: 0, value: -0.48, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                  { id: 'k8', position: 2, value: 0.0, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                  { id: 'k9', position: 4, value: 0.48, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                ],
              },
              't-spread': {
                type: 'BasicKeyframedTrack',
                keyframes: [
                  { id: 'k10', position: 0, value: 1.07, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                  { id: 'k11', position: 2, value: 1.0, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                  { id: 'k12', position: 4, value: 0.94, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                ],
              },
              't-ember': {
                type: 'BasicKeyframedTrack',
                keyframes: [
                  { id: 'k13', position: 0, value: 1.45, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                  { id: 'k14', position: 2, value: 2.35, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                  { id: 'k15', position: 4, value: 1.85, connectedRight: true, handles: [0.45, 0, 0.55, 1] },
                ],
              },
            },
          },
        },
      },
    },
  },
};

const theatreRigRef = {
  cameraY: 0,
  cameraZ: 5.25,
  poleYaw: 0,
  ringSpread: 1.0,
  emberIntensity: 2.35,
};

let convergenceProject: ReturnType<typeof getProject> | null = null;
function getConvergenceSheet() {
  if (!convergenceProject) {
    convergenceProject = getProject('SAKHO115_Convergence', {
      state: CONVERGENCE_THEATRE_STATE,
    });
  }
  return convergenceProject.sheet('Equilibrium_Sequence');
}

/**
 * Procedural metallic reflection environment generated on a tiny 256x128 2D canvas
 * and prefiltered with PMREMGenerator, replacing heavy @react-three/drei <Environment>.
 */
const ProceduralGothicEnvironment: React.FC<{ isCompact: boolean }> = ({ isCompact }) => {
  const { gl, scene } = useThree();

  useEffect(() => {
    const texW = isCompact ? 128 : 256;
    const texH = isCompact ? 64 : 128;
    const canvas = document.createElement('canvas');
    canvas.width = texW;
    canvas.height = texH;
    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const baseGrad = ctx.createLinearGradient(0, 0, 0, texH);
    baseGrad.addColorStop(0, '#1C1414');
    baseGrad.addColorStop(0.5, '#0D0809');
    baseGrad.addColorStop(1, '#190A0C');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, texW, texH);

    const scale = texW / 256;
    const parchmentGlow = ctx.createRadialGradient(
      192 * scale,
      34 * scale,
      4 * scale,
      192 * scale,
      34 * scale,
      72 * scale
    );
    parchmentGlow.addColorStop(0, 'rgba(249, 244, 233, 0.95)');
    parchmentGlow.addColorStop(0.45, 'rgba(232, 219, 199, 0.45)');
    parchmentGlow.addColorStop(1, 'rgba(232, 219, 199, 0)');
    ctx.fillStyle = parchmentGlow;
    ctx.fillRect(110 * scale, 0, 146 * scale, 110 * scale);

    const crimsonGlow = ctx.createRadialGradient(
      58 * scale,
      92 * scale,
      4 * scale,
      58 * scale,
      92 * scale,
      68 * scale
    );
    crimsonGlow.addColorStop(0, 'rgba(168, 40, 43, 0.9)');
    crimsonGlow.addColorStop(0.5, 'rgba(122, 30, 32, 0.4)');
    crimsonGlow.addColorStop(1, 'rgba(122, 30, 32, 0)');
    ctx.fillStyle = crimsonGlow;
    ctx.fillRect(0, 20 * scale, 140 * scale, 108 * scale);

    const equirectTex = new THREE.CanvasTexture(canvas);
    equirectTex.colorSpace = THREE.SRGBColorSpace;
    equirectTex.mapping = THREE.EquirectangularReflectionMapping;
    equirectTex.needsUpdate = true;

    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();
    const envTarget = pmrem.fromEquirectangular(equirectTex);

    const prevEnvironment = scene.environment;
    scene.environment = envTarget.texture;

    return () => {
      scene.environment = prevEnvironment;
      envTarget.dispose();
      pmrem.dispose();
      equirectTex.dispose();
    };
  }, [gl, scene, isCompact]);

  return null;
};

/**
 * Single-draw-call atmospheric bone dust point cloud for HIGH tiers.
 */
const AtmosphericEmberDust: React.FC<{ count?: number }> = ({ count = 24 }) => {
  const pointsRef = useRef<THREE.Points | null>(null);

  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const h1 = Math.abs(Math.sin((i + 1) * 12.9898) * 43758.5453) % 1;
      const h2 = Math.abs(Math.sin((i + 1) * 78.233) * 43758.5453) % 1;
      const h3 = Math.abs(Math.sin((i + 1) * 39.425) * 43758.5453) % 1;

      const theta = h1 * Math.PI * 2;
      const phi = Math.acos(2 * h2 - 1);
      const radius = 1.45 + h3 * 0.95;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: '#E8DBC7',
      size: 0.042,
      transparent: true,
      opacity: 0.42,
      sizeAttenuation: true,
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

  useFrame((_, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const dt = Math.min(delta, 0.05);
    pts.rotation.y += dt * 0.075;
    pts.rotation.x += dt * 0.025;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
};

const AstrolabeAssembly: React.FC<{
  focusPole: 'human' | 'equilibrium' | 'skeleton';
  isHighDetail: boolean;
  isBalancedMobile: boolean;
  dragOrbitRef: React.MutableRefObject<DragOrbitState>;
}> = ({ focusPole, isHighDetail, isBalancedMobile, dragOrbitRef }) => {
  const { camera } = useThree();
  const floatGroupRef = useRef<THREE.Group | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const outerRingRef = useRef<THREE.Mesh | null>(null);
  const midRingRef = useRef<THREE.Mesh | null>(null);
  const innerRingRef = useRef<THREE.Mesh | null>(null);

  const geometries = useMemo(() => {
    const radialSeg = isHighDetail ? 16 : isBalancedMobile ? 8 : 10;
    const outerTubular = isHighDetail ? 72 : isBalancedMobile ? 32 : 48;
    const midTubular = isHighDetail ? 64 : isBalancedMobile ? 28 : 42;
    const innerTubular = isHighDetail ? 56 : isBalancedMobile ? 24 : 36;
    const sphereSegW = isHighDetail ? 32 : isBalancedMobile ? 16 : 22;
    const sphereSegH = isHighDetail ? 24 : isBalancedMobile ? 12 : 16;

    return {
      outer: new THREE.TorusGeometry(1.62, 0.025, radialSeg, outerTubular),
      mid: new THREE.TorusGeometry(1.26, 0.03, radialSeg, midTubular),
      inner: new THREE.TorusGeometry(0.9, 0.02, radialSeg, innerTubular),
      coreLeft: new THREE.SphereGeometry(
        0.42,
        sphereSegW,
        sphereSegH,
        0,
        Math.PI
      ),
      coreRight: new THREE.SphereGeometry(
        0.42,
        sphereSegW,
        sphereSegH,
        Math.PI,
        Math.PI
      ),
      ember: new THREE.OctahedronGeometry(0.11, 0),
    };
  }, [isHighDetail, isBalancedMobile]);

  const materials = useMemo(
    () => ({
      boneRing: new THREE.MeshStandardMaterial({
        color: '#D4B79F',
        roughness: 0.42,
        metalness: 0.55,
      }),
      obsidianRing: new THREE.MeshStandardMaterial({
        color: '#2B1113',
        roughness: 0.35,
        metalness: 0.72,
      }),
      crimsonRing: new THREE.MeshStandardMaterial({
        color: '#8E2023',
        roughness: 0.3,
        metalness: 0.65,
        emissive: '#4A1217',
        emissiveIntensity: 0.45,
      }),
      humanShell: new THREE.MeshStandardMaterial({
        color: '#F9F4E9',
        roughness: 0.6,
        metalness: 0.12,
      }),
      skeletonShell: new THREE.MeshStandardMaterial({
        color: '#110B0C',
        roughness: 0.35,
        metalness: 0.75,
      }),
      blueFlameCore: new THREE.MeshStandardMaterial({
        color: '#38BDF8',
        emissive: '#38BDF8',
        emissiveIntensity: 2.35,
        toneMapped: false,
      }),
    }),
    []
  );

  // Bind Theatre.js keyframed choreography object cleanly without React state churn
  useEffect(() => {
    const sheet = getConvergenceSheet();
    const rigObj = sheet.object('AstrolabeRig', {
      cameraY: 0,
      cameraZ: 5.25,
      poleYaw: 0,
      ringSpread: 1.0,
      emberIntensity: 2.35,
    });

    const unsub = rigObj.onValuesChange((vals) => {
      theatreRigRef.cameraY = vals.cameraY;
      theatreRigRef.cameraZ = vals.cameraZ;
      theatreRigRef.poleYaw = vals.poleYaw;
      theatreRigRef.ringSpread = vals.ringSpread;
      theatreRigRef.emberIntensity = vals.emberIntensity;
      materials.blueFlameCore.emissiveIntensity = vals.emberIntensity;
    });

    const targetPos = focusPole === 'human' ? 0 : focusPole === 'skeleton' ? 4 : 2;
    const tween = gsap.to(sheet.sequence, {
      position: targetPos,
      duration: 1.05,
      ease: 'power3.inOut',
    });

    return () => {
      tween.kill();
      unsub();
    };
  }, [focusPole, materials.blueFlameCore]);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
    };
  }, [geometries]);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    camera.position.y = THREE.MathUtils.lerp(camera.position.y, theatreRigRef.cameraY, 0.1);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, theatreRigRef.cameraZ, 0.1);
    camera.lookAt(0, 0, 0);

    if (floatGroupRef.current) {
      floatGroupRef.current.position.y = Math.sin(t * 1.4) * 0.12;
      floatGroupRef.current.rotation.z = Math.sin(t * 0.7) * 0.04;
      floatGroupRef.current.scale.setScalar(theatreRigRef.ringSpread);
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.y += dt * 0.22;
      outerRingRef.current.rotation.x += dt * 0.08;
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.x -= dt * 0.28;
      midRingRef.current.rotation.z += dt * 0.14;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= dt * 0.38;
      innerRingRef.current.rotation.z -= dt * 0.16;
    }
    if (groupRef.current) {
      const pointerTiltX = state.pointer.y * 0.16 + dragOrbitRef.current.pitch;
      const pointerTiltY = state.pointer.x * 0.2 + theatreRigRef.poleYaw + dragOrbitRef.current.yaw;
      if (!dragOrbitRef.current.dragging) {
        dragOrbitRef.current.pitch *= 0.994;
      }
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointerTiltX,
        0.1
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointerTiltY,
        0.1
      );
    }
  });

  return (
    <group ref={floatGroupRef}>
      <group ref={groupRef} name="gothic-equilibrium-astrolabe">
        <mesh ref={outerRingRef} geometry={geometries.outer} material={materials.boneRing} />

        <mesh
          ref={midRingRef}
          rotation={[Math.PI / 3, 0, Math.PI / 6]}
          geometry={geometries.mid}
          material={materials.obsidianRing}
        />

        <mesh
          ref={innerRingRef}
          rotation={[Math.PI / 4, Math.PI / 4, 0]}
          geometry={geometries.inner}
          material={materials.crimsonRing}
        />

        <group>
          <mesh geometry={geometries.coreLeft} material={materials.humanShell} />
          <mesh geometry={geometries.coreRight} material={materials.skeletonShell} />
          <mesh position={[0, 0, 0.46]} geometry={geometries.ember} material={materials.blueFlameCore} />
        </group>
      </group>
    </group>
  );
};

const ContextLossGuard: React.FC<{ onLost: () => void }> = ({ onLost }) => {
  const { gl } = useThree();

  useEffect(() => {
    const el = gl.domElement;
    const handleLost = (e: Event) => {
      e.preventDefault();
      onLost();
    };
    el.addEventListener('webglcontextlost', handleLost);
    return () => {
      el.removeEventListener('webglcontextlost', handleLost);
    };
  }, [gl, onLost]);

  return null;
};

/**
 * Lazy-loaded Three.js / R3F + Theatre.js Gothic Equilibrium Astrolabe.
 * - Zero @react-three/drei dependency (lightweight procedural PMREM + Points)
 * - Theatre.js sequence keyframed across Human <-> Equilibrium <-> Skeleton camera & ring choreography
 * - Selective Bloom strictly isolated in a nested lazy HIGH-tier chunk
 */
export const AstrolabeCanvas: React.FC<AstrolabeCanvasProps> = ({
  focusPole,
  allowPostprocessing,
  adaptiveProfile = 'desktop-high',
  maxDpr,
  inView,
  isTabHidden = false,
}) => {
  const [contextLost, setContextLost] = useState(false);
  const dragOrbitRef = useRef<DragOrbitState>({ yaw: 0, pitch: 0, dragging: false });
  const dragPointerRef = useRef<{ id: number; x: number; y: number } | null>(null);

  if (contextLost) {
    return (
      <AstrolabeFallback
        mode="skeleton"
        focusPole={focusPole}
        reducedMotion={false}
      />
    );
  }

  const isBalancedMobile = adaptiveProfile === 'mobile-balanced';
  const isMobileHigh = adaptiveProfile === 'mobile-high';
  const isCompactEnv = isBalancedMobile || isMobileHigh;
  const showDust = allowPostprocessing || isMobileHigh;

  const handleOrbitDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragPointerRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    dragOrbitRef.current.dragging = true;
  };

  const handleOrbitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const active = dragPointerRef.current;
    if (!active || active.id !== e.pointerId) return;
    const dx = e.clientX - active.x;
    const dy = e.clientY - active.y;
    active.x = e.clientX;
    active.y = e.clientY;
    dragOrbitRef.current.yaw += dx * 0.009;
    dragOrbitRef.current.pitch = Math.max(-0.55, Math.min(0.55, dragOrbitRef.current.pitch + dy * 0.007));
  };

  const handleOrbitEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragPointerRef.current?.id === e.pointerId) {
      dragPointerRef.current = null;
      dragOrbitRef.current.dragging = false;
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  return (
    <div className="relative w-full h-full touch-pan-y">
      <Canvas
        dpr={maxDpr}
        frameloop={inView && !isTabHidden ? 'always' : 'never'}
        camera={{ position: [0, 0, 5.25], fov: 38, near: 0.1, far: 30 }}
        gl={{
          alpha: true,
          antialias: !isBalancedMobile,
          powerPreference: isBalancedMobile ? 'default' : 'high-performance',
        }}
        className="w-full h-full"
      >
        <ContextLossGuard onLost={() => setContextLost(true)} />
        <ambientLight intensity={0.45} />
        <hemisphereLight args={['#E8DBC7', '#2B1113', 0.45]} />
        <directionalLight position={[4, 4, 5]} intensity={1.15} color="#F9F4E9" />
        <directionalLight position={[-4, -3, 3]} intensity={1.1} color="#A8282B" />

        <ProceduralGothicEnvironment isCompact={isCompactEnv} />

        <AstrolabeAssembly
          focusPole={focusPole}
          isHighDetail={allowPostprocessing}
          isBalancedMobile={isBalancedMobile}
          dragOrbitRef={dragOrbitRef}
        />

        {showDust && <AtmosphericEmberDust count={isMobileHigh ? 14 : 24} />}

        {allowPostprocessing && (
          <Suspense fallback={null}>
            <LazyAstrolabeBloomPass />
          </Suspense>
        )}
      </Canvas>

      {/* Centered circular touch-drag hitbox so dragging Astrolabe orbits 3D while perimeter scrolls natively */}
      <div
        role="application"
        aria-label="Drag to rotate Gothic Equilibrium Astrolabe"
        data-cursor="ORBIT"
        onPointerDown={handleOrbitDown}
        onPointerMove={handleOrbitMove}
        onPointerUp={handleOrbitEnd}
        onPointerCancel={handleOrbitEnd}
        className="absolute inset-[12%] rounded-full z-10 touch-none cursor-grab active:cursor-grabbing"
      />
    </div>
  );
};

export default AstrolabeCanvas;
