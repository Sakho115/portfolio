import React, { useEffect, useRef } from 'react';
import { useAccessibility } from '../a11y/AccessibilityContext';
import { useQualityTier } from '../performance/QualityTierContext';
import { useExperienceStore } from '../state/experienceStore';

export type AtmosphereMode = 'human-petals' | 'skeleton-petals-ash';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  vAngle: number;
  tumblePhase: number;
  tumbleSpeed: number;
  swayOffset: number;
  kind: 'petal' | 'ash' | 'ember';
  colorMain: string;
  colorEdge: string;
  opacity: number;
  life: number;
  maxLife: number;
}

const HUMAN_PETAL_PALETTE = [
  { main: '#7A1E20', edge: '#4A1217' },
  { main: '#8E282B', edge: '#5A1619' },
  { main: '#692123', edge: '#3D1113' },
  { main: '#963A32', edge: '#6B241E' },
];

const SKELETON_PETAL_PALETTE = [
  { main: '#5E1316', edge: '#2B1113' },
  { main: '#421216', edge: '#1A0A0B' },
  { main: '#7A1E20', edge: '#3A0E10' },
  { main: '#241416', edge: '#0E090A' },
];

function createAmbientParticle(
  width: number,
  height: number,
  mode: AtmosphereMode,
  spawnAnywhere: boolean
): Particle {
  const z = 0.35 + Math.random() * 0.65;
  const isSkeleton = mode === 'skeleton-petals-ash';
  const isAsh = isSkeleton && Math.random() < 0.36;
  const palette = isSkeleton ? SKELETON_PETAL_PALETTE : HUMAN_PETAL_PALETTE;
  const swatch = palette[Math.floor(Math.random() * palette.length)];

  return {
    x: Math.random() * (width + 120) - 60,
    y: spawnAnywhere ? Math.random() * height : -30 - Math.random() * 90,
    z,
    vx: isSkeleton ? -0.18 + Math.random() * 0.52 : -0.15 + Math.random() * 0.42,
    vy: isAsh
      ? (0.28 + Math.random() * 0.46) * z
      : (isSkeleton ? 0.34 + Math.random() * 0.52 : 0.45 + Math.random() * 0.64) * z,
    size: isAsh ? 1.5 + Math.random() * 2.2 * z : (7 + Math.random() * 7.5) * z,
    angle: Math.random() * Math.PI * 2,
    vAngle: (Math.random() - 0.5) * 0.022,
    tumblePhase: Math.random() * Math.PI * 2,
    tumbleSpeed: 0.014 + Math.random() * 0.02,
    swayOffset: Math.random() * Math.PI * 2,
    kind: isAsh ? 'ash' : 'petal',
    colorMain: swatch.main,
    colorEdge: swatch.edge,
    opacity: isAsh ? (0.18 + Math.random() * 0.34) * z : (0.38 + Math.random() * 0.45) * z,
    life: 0,
    maxLife: Infinity,
  };
}

function createTransitionEmber(
  width: number,
  height: number,
  originX: number,
  originY: number,
  progress: number,
  isBurn: boolean
): Particle {
  // Spawn roughly near expanding burn/disintegration circumference
  const theta = Math.random() * Math.PI * 2;
  const spreadRadius = Math.max(40, progress * Math.hypot(width, height) * 0.52);
  const cx = originX * width + Math.cos(theta) * spreadRadius * (0.75 + Math.random() * 0.4);
  const cy = originY * height + Math.sin(theta) * spreadRadius * (0.75 + Math.random() * 0.4);
  const clampedX = Math.max(-20, Math.min(width + 20, cx));
  const clampedY = Math.max(-20, Math.min(height + 20, cy));

  const isEmberSpark = isBurn && Math.random() < 0.72;
  return {
    x: clampedX,
    y: clampedY,
    z: 0.65 + Math.random() * 0.35,
    vx: Math.cos(theta) * (0.6 + Math.random() * 1.4) + (isBurn ? 0.3 : -0.4),
    vy: isBurn ? -(0.8 + Math.random() * 1.9) : -(0.45 + Math.random() * 1.1),
    size: isEmberSpark ? 1.8 + Math.random() * 2.8 : 2.5 + Math.random() * 3.5,
    angle: Math.random() * Math.PI * 2,
    vAngle: (Math.random() - 0.5) * 0.08,
    tumblePhase: Math.random() * Math.PI * 2,
    tumbleSpeed: 0.05,
    swayOffset: Math.random() * Math.PI * 2,
    kind: isEmberSpark ? 'ember' : 'ash',
    colorMain: isEmberSpark ? '#FF6B35' : '#C9B6A4',
    colorEdge: isEmberSpark ? '#A8282B' : '#4A1217',
    opacity: isEmberSpark ? 0.85 : 0.55,
    life: 0,
    maxLife: 45 + Math.random() * 40,
  };
}

function drawRosePetal(ctx: CanvasRenderingContext2D, p: Particle, scorchTint: number) {
  const tilt = 0.35 + 0.65 * Math.abs(Math.cos(p.tumblePhase));
  const w = p.size;
  const h = p.size * 1.38 * tilt;

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  ctx.globalAlpha = p.opacity;

  const grad = ctx.createLinearGradient(-w, -h, w, h);
  grad.addColorStop(0, scorchTint > 0.45 ? '#360F11' : p.colorMain);
  grad.addColorStop(0.75, scorchTint > 0.45 ? '#160708' : p.colorEdge);
  grad.addColorStop(1, '#120506');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.58);
  ctx.bezierCurveTo(-w * 0.95, h * 0.38, -w * 1.05, -h * 0.45, -w * 0.28, -h * 0.65);
  ctx.quadraticCurveTo(0, -h * 0.48, w * 0.34, -h * 0.62);
  ctx.bezierCurveTo(w * 0.95, -h * 0.36, w * 0.85, h * 0.42, 0, h * 0.58);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(249, 244, 233, 0.08)';
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.48);
  ctx.quadraticCurveTo(w * 0.08, 0, 0, -h * 0.42);
  ctx.stroke();

  ctx.restore();
}

function drawAshParticle(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  const fade = p.maxLife < Infinity ? Math.max(0, 1 - p.life / p.maxLife) : 1;
  ctx.globalAlpha = p.opacity * fade;
  ctx.fillStyle = p.z > 0.85 && Math.sin(p.swayOffset) > 0.85 ? '#A8282B' : '#C9B6A4';
  ctx.fillRect(-p.size * 0.6, -p.size * 0.4, p.size * 1.2, p.size * 0.8);
  ctx.restore();
}

function drawEmberParticle(ctx: CanvasRenderingContext2D, p: Particle) {
  const fade = p.maxLife < Infinity ? Math.max(0, 1 - p.life / p.maxLife) : 1;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.globalAlpha = p.opacity * fade;

  const r = p.size * 1.4;
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2);
  g.addColorStop(0, '#FFB07A');
  g.addColorStop(0.4, '#FF5A2A');
  g.addColorStop(0.8, '#7A1E20');
  g.addColorStop(1, 'rgba(122, 30, 32, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, r * 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export interface FallingPetalsProps {
  mode: AtmosphereMode;
  className?: string;
}

/**
 * Unified atmospheric particle system supporting dried rose petals, ash flecks,
 * and heat-reactive burn/disintegration embers during world transitions.
 */
export const FallingPetals: React.FC<FallingPetalsProps> = ({ mode, className = '' }) => {
  const { prefersReducedMotion } = useAccessibility();
  const { petalCount, maxDpr, isTabHidden } = useQualityTier();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const transientsRef = useRef<Particle[]>([]);
  const modeRef = useRef<AtmosphereMode>(mode);
  modeRef.current = mode;

  useEffect(() => {
    if (prefersReducedMotion || petalCount <= 0) {
      particlesRef.current = [];
      transientsRef.current = [];
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr[1]);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    particlesRef.current = Array.from({ length: petalCount }, () =>
      createAmbientParticle(width, height, modeRef.current, true)
    );

    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const store = useExperienceStore.getState();
      if (store.isTabHidden || isTabHidden) {
        lastTime = now;
        rafId = requestAnimationFrame(loop);
        return;
      }

      const dt = Math.min(32, now - lastTime) / 16.6667;
      lastTime = now;

      const curMode = modeRef.current;
      const windBurst = store.petalWindForce;
      const scrollGust = Math.max(-0.9, Math.min(0.9, (store.scrollVelocity || 0) * 0.025));
      const isTransitioning = store.transitionActive;
      const isBurn = isTransitioning && store.transitionVisualStyle === 'burn';
      const isAsh = isTransitioning && store.transitionVisualStyle === 'ash-dissolve';

      const gustWave =
        Math.sin(now * 0.00055) * (curMode === 'skeleton-petals-ash' ? 0.34 : 0.22) +
        scrollGust * 0.45;
      const scorchFactor = isBurn ? Math.sin(store.transitionProgress * Math.PI) : 0;

      ctx.clearRect(0, 0, width, height);

      // Spawn capped burning embers / ash bursts along active transition perimeter
      const maxTransients = Math.min(28, petalCount);
      if ((isBurn || isAsh) && store.transitionProgress > 0.04 && store.transitionProgress < 0.92) {
        if (transientsRef.current.length < maxTransients && Math.random() < 0.65) {
          transientsRef.current.push(
            createTransitionEmber(
              width,
              height,
              store.transitionOriginX,
              store.transitionOriginY,
              store.transitionProgress,
              isBurn
            )
          );
        }
      }

      const list = particlesRef.current;
      // Ensure array count tracks tier changes
      while (list.length < petalCount) {
        list.push(createAmbientParticle(width, height, curMode, true));
      }
      if (list.length > petalCount) {
        list.length = petalCount;
      }

      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        p.swayOffset += 0.015 * dt;
        p.tumblePhase += p.tumbleSpeed * dt;

        const swirlX = Math.sin(p.swayOffset) * 0.36 * p.z + gustWave * p.z + windBurst * 2.5 * p.z;
        const heatLiftY = isBurn ? -Math.abs(windBurst) * 0.55 * p.z : Math.abs(windBurst) * 1.15 * p.z;

        p.x += (p.vx + swirlX) * dt;
        p.y += (p.vy + heatLiftY) * dt;
        p.angle += (p.vAngle + windBurst * 0.04) * dt;

        if (p.y > height + 40 || p.y < -60 || p.x > width + 80 || p.x < -80) {
          list[i] = createAmbientParticle(width, height, curMode, false);
          if (Math.abs(windBurst) > 0.45) {
            list[i].x = windBurst > 0 ? -30 : width + 30;
            list[i].y = Math.random() * height * 0.85;
          }
        }

        if (p.kind === 'ash') {
          drawAshParticle(ctx, p);
        } else {
          drawRosePetal(ctx, p, scorchFactor);
        }
      }

      // Render & retire temporary transition ember/ash sparks
      const tr = transientsRef.current;
      for (let j = tr.length - 1; j >= 0; j--) {
        const tp = tr[j];
        tp.life += dt;
        if (tp.life >= tp.maxLife) {
          tr.splice(j, 1);
          continue;
        }
        tp.swayOffset += 0.06 * dt;
        tp.x += (tp.vx + Math.sin(tp.swayOffset) * 0.6) * dt;
        tp.y += tp.vy * dt;
        tp.angle += tp.vAngle * dt;

        if (tp.kind === 'ember') {
          drawEmberParticle(ctx, tp);
        } else {
          drawAshParticle(ctx, tp);
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [petalCount, maxDpr, prefersReducedMotion, isTabHidden]);

  if (prefersReducedMotion || petalCount <= 0) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-30 ${className}`}
    />
  );
};
