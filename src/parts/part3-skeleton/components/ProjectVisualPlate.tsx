import React, { useEffect, useRef, useState } from 'react';
import { ShieldAlert, Zap } from 'lucide-react';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useQualityTier } from '@/shared/performance/QualityTierContext';
import { ProjectVisualKind } from '../data/skeletonContent';

const BLACKWALL_STRATA = [
  {
    id: 'ingress',
    label: '01 · Ingress Inspection',
    threat: 'Prompt Hijack',
    note: 'Intercepts indirect prompt injections & adversarial context strings before model ingestion.',
    deflectXRatio: 0.14,
    deflectXSvg: 58,
  },
  {
    id: 'guardrail',
    label: '02 · Policy Boundary',
    threat: 'Unsafe Tool Call',
    note: 'Enforces strict capability boundaries around agent tool-call arguments & permissions.',
    deflectXRatio: 0.24,
    deflectXSvg: 112,
  },
  {
    id: 'leakage',
    label: '03 · Output Filter',
    threat: 'Data Exfiltration',
    note: 'Prevents sensitive credential & internal secret exfiltration across generation boundaries.',
    deflectXRatio: 0.34,
    deflectXSvg: 174,
  },
] as const;

const TRACE_STAGES = [
  {
    id: 'anchor',
    label: 'Victim Anchor',
    detail: 'Targeted crawl originates outward from reported compromised address.',
  },
  {
    id: 'subgraph',
    label: 'Subgraph Hops',
    detail: 'PostgreSQL + Apache AGE & NetworkX reconstruct structural flow paths.',
  },
  {
    id: 'shap',
    label: 'SHAP Evidence',
    detail: 'XGBoost + SHAP surfaces explainable structural/temporal risk toward probable VASP.',
  },
] as const;

interface AttackPacket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  deflected: boolean;
  life: number;
}

const BlackwallSimulationCanvas: React.FC<{ activeLayer: string; burstKey: number }> = ({
  activeLayer,
  burstKey,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isTabHidden, maxDpr } = useQualityTier();
  const activeLayerRef = useRef(activeLayer);
  activeLayerRef.current = activeLayer;

  const packetsRef = useRef<AttackPacket[]>([]);

  useEffect(() => {
    // Inject probe burst when user clicks button or changes active boundary
    const canvas = canvasRef.current;
    if (!canvas) return;
    const h = canvas.clientHeight || 260;
    for (let i = 0; i < 6; i++) {
      packetsRef.current.push({
        x: 6,
        y: h * (0.28 + Math.random() * 0.44),
        vx: 3.1 + Math.random() * 1.4,
        vy: (Math.random() - 0.5) * 0.45,
        deflected: false,
        life: 0,
      });
    }
  }, [burstKey, activeLayer]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let inView = false;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr[1]);
      const w = Math.max(240, canvas.clientWidth);
      const h = Math.max(180, canvas.clientHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });

    let frameTick = 0;

    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!inView || isTabHidden) return;

      frameTick++;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const spec = BLACKWALL_STRATA.find((s) => s.id === activeLayerRef.current) ?? BLACKWALL_STRATA[0];
      const wallX = w * spec.deflectXRatio;

      ctx.fillStyle = '#080708';
      ctx.fillRect(0, 0, w, h);

      // Subtle architectural coordinate lattice
      ctx.strokeStyle = 'rgba(43, 17, 19, 0.38)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let gx = 1; gx <= 4; gx++) {
        ctx.moveTo((w * gx) / 5, 0);
        ctx.lineTo((w * gx) / 5, h);
      }
      ctx.moveTo(0, h * 0.5);
      ctx.lineTo(w, h * 0.5);
      ctx.stroke();

      // Draw all 3 containment boundaries
      BLACKWALL_STRATA.forEach((layer) => {
        const lx = w * layer.deflectXRatio;
        const isCurrent = layer.id === spec.id;
        ctx.strokeStyle = isCurrent ? '#A8282B' : 'rgba(122, 30, 32, 0.45)';
        ctx.lineWidth = isCurrent ? 2.4 : 1.1;
        ctx.setLineDash(layer.id === 'guardrail' ? [5, 4] : []);
        ctx.beginPath();
        ctx.moveTo(lx, h * 0.14);
        ctx.lineTo(lx, h * 0.86);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Sanctuary protected AI core on right (Rare #38BDF8 identity)
      const coreX = w * 0.66;
      const coreY = h * 0.5;
      const pulse = 1 + Math.sin(frameTick * 0.05) * 0.06;

      ctx.strokeStyle = 'rgba(230, 225, 214, 0.55)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(coreX, coreY - 36);
      ctx.lineTo(coreX + 36, coreY);
      ctx.lineTo(coreX, coreY + 36);
      ctx.lineTo(coreX - 36, coreY);
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.beginPath();
      ctx.arc(coreX, coreY, 20 * pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(coreX, coreY, 6, 0, Math.PI * 2);
      ctx.fill();

      // Periodically spawn ambient adversarial signals
      if (frameTick % 26 === 0 && packetsRef.current.length < 22) {
        packetsRef.current.push({
          x: 0,
          y: h * (0.24 + Math.random() * 0.52),
          vx: 2.2 + Math.random() * 0.9,
          vy: (Math.random() - 0.5) * 0.25,
          deflected: false,
          life: 0,
        });
      }

      const pkts = packetsRef.current;
      for (let i = pkts.length - 1; i >= 0; i--) {
        const p = pkts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.deflected) p.life++;

        if (!p.deflected && p.x >= wallX - 2) {
          p.deflected = true;
          p.x = wallX - 2;
          p.vx = -0.8 - Math.random() * 0.9;
          p.vy = (p.y < coreY ? -1 : 1) * (1.2 + Math.random() * 1.4);

          // Deflection impact flash
          ctx.fillStyle = 'rgba(255, 107, 53, 0.85)';
          ctx.beginPath();
          ctx.arc(wallX, p.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

        if (p.life > 28 || p.x < -12 || p.y < -12 || p.y > h + 12) {
          pkts.splice(i, 1);
          continue;
        }

        const alpha = p.deflected ? Math.max(0, 1 - p.life / 28) : 0.9;
        ctx.fillStyle = p.deflected ? `rgba(255, 118, 64, ${alpha})` : `rgba(168, 40, 43, ${alpha})`;
        ctx.fillRect(p.x - 4, p.y - 1.5, 8, 3);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [isTabHidden, maxDpr]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Real-time Blackwall perimeter signal interception simulation"
      className="w-full h-full min-h-[210px] block"
    />
  );
};

/**
 * Domain-specific interactive & architectural relic plates across Skeleton World.
 */
export const ProjectVisualPlate: React.FC<{
  kind: ProjectVisualKind;
  title: string;
  interactive?: boolean;
}> = ({ kind, title, interactive = false }) => {
  const { prefersReducedMotion } = useAccessibility();
  const { effectiveTier } = useQualityTier();
  const [activeLayer, setActiveLayer] = useState<string>(
    kind === 'blackwall' ? 'ingress' : 'anchor'
  );
  const [burstKey, setBurstKey] = useState(0);

  if (kind === 'blackwall') {
    const activeInfo =
      BLACKWALL_STRATA.find((s) => s.id === activeLayer) ?? BLACKWALL_STRATA[0];
    const useLiveSim = interactive && !prefersReducedMotion && effectiveTier !== 'LOW';

    return (
      <div className="relative w-full h-full bg-[#080708] flex flex-col justify-between overflow-hidden">
        {useLiveSim ? (
          <div
            onClick={(e) => {
              e.stopPropagation();
              setBurstKey((k) => k + 1);
            }}
            data-cursor="PROBE"
            className="flex-1 min-h-[210px] cursor-crosshair"
          >
            <BlackwallSimulationCanvas activeLayer={activeLayer} burstKey={burstKey} />
          </div>
        ) : (
          <svg
            viewBox="0 0 640 360"
            className="w-full h-full flex-1"
            fill="none"
            aria-label={`${title} interactive AI firewall containment architecture`}
          >
            <rect width="640" height="360" fill="#080708" />
            <path
              d="M0 90 H640 M0 180 H640 M0 270 H640 M160 0 V360 M320 0 V360 M480 0 V360"
              stroke="#2B1113"
              strokeOpacity="0.32"
              strokeWidth="0.8"
            />
            <rect
              x="58"
              y="40"
              width="524"
              height="280"
              stroke={activeLayer === 'ingress' ? '#A8282B' : '#2B1113'}
              strokeWidth={activeLayer === 'ingress' ? '2.5' : '1.3'}
            />
            <rect
              x="112"
              y="76"
              width="416"
              height="208"
              stroke={activeLayer === 'guardrail' ? '#A8282B' : '#7A1E20'}
              strokeWidth={activeLayer === 'guardrail' ? '2.5' : '1.4'}
              strokeDasharray="6 4"
            />
            <rect
              x="174"
              y="112"
              width="292"
              height="136"
              fill="#140A0B"
              stroke={activeLayer === 'leakage' ? '#E6E1D6' : '#C9B6A4'}
              strokeWidth={activeLayer === 'leakage' ? '2.2' : '0.9'}
              strokeOpacity={activeLayer === 'leakage' ? '0.95' : '0.4'}
            />
            <path d={`M12 180 H${activeInfo.deflectXSvg - 4}`} stroke="#A8282B" strokeWidth="2.6" />
            <circle cx={activeInfo.deflectXSvg} cy="180" r="6" fill="#FF6B35" />
            <polygon points="320,136 362,180 320,224 278,180" fill="#1D0B0D" stroke="#E6E1D6" strokeWidth="1.2" />
            <circle cx="320" cy="180" r="7" fill="#38BDF8" fillOpacity="0.95" />
          </svg>
        )}

        {interactive && (
          <div className="relative z-10 border-t border-skeleton-blood/70 bg-black/95 px-4 py-3 flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {BLACKWALL_STRATA.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveLayer(s.id);
                  }}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider border transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-crimson ${
                    activeLayer === s.id
                      ? 'border-brand-crimson-bright bg-brand-crimson/25 text-white'
                      : 'border-skeleton-blood text-skeleton-bone/70 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}

              {useLiveSim && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setBurstKey((k) => k + 1);
                  }}
                  className="ml-auto inline-flex items-center gap-1 px-2.5 py-1 rounded border border-brand-crimson-bright/65 bg-brand-crimson/20 text-[10px] font-mono uppercase tracking-wider text-white hover:bg-brand-crimson transition-colors"
                >
                  <Zap size={10} />
                  <span>Inject Probe</span>
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-skeleton-bone/90">
              <span>{activeInfo.note}</span>
              <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-widest text-brand-crimson-bright">
                <ShieldAlert size={11} />
                <span>Deflecting: {activeInfo.threat}</span>
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (kind === 'trace') {
    const activeStage = TRACE_STAGES.find((s) => s.id === activeLayer) ?? TRACE_STAGES[0];

    return (
      <div className="relative w-full h-full bg-[#080708] flex flex-col justify-between overflow-hidden">
        <svg
          viewBox="0 0 640 360"
          className="w-full h-full flex-1"
          fill="none"
          aria-label={`${title} interactive crypto forensics graph diagram`}
        >
          <rect width="640" height="360" fill="#080708" />
          <path d="M0 180 H640 M320 0 V360" stroke="#2B1113" strokeWidth="0.9" strokeOpacity="0.55" />

          {/* Secondary Graph Topology */}
          <path
            d="M116 180 L238 106 L378 142 L516 90"
            stroke="#C9B6A4"
            strokeOpacity={activeLayer === 'subgraph' ? '0.85' : '0.35'}
            strokeWidth="1.4"
          />
          <path
            d="M238 106 L252 252 M378 142 L396 222 M238 106 L396 222"
            stroke="#C9B6A4"
            strokeOpacity="0.25"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {/* Primary Targeted Investigation Path */}
          <path
            d="M116 180 L252 252 L396 222 L530 266"
            stroke="#A8282B"
            strokeWidth={activeLayer === 'subgraph' ? '3.2' : '2'}
          />

          {/* Victim Origin Node */}
          <g onClick={() => setActiveLayer('anchor')} className="cursor-pointer">
            <circle cx="116" cy="180" r="34" fill="transparent" />
            <circle
              cx="116"
              cy="180"
              r={activeLayer === 'anchor' ? '32' : '24'}
              stroke="#A8282B"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />
            <circle cx="116" cy="180" r="10" fill="#A8282B" />
          </g>

          {/* Subgraph Hop Nodes */}
          <g onClick={() => setActiveLayer('subgraph')} className="cursor-pointer">
            <circle cx="252" cy="252" r="28" fill="transparent" />
            <circle cx="396" cy="222" r="28" fill="transparent" />
            <circle cx="238" cy="106" r="7" fill="#1A0F0F" stroke="#C9B6A4" strokeWidth="1.5" />
            <circle cx="252" cy="252" r="9" fill="#2B1113" stroke="#A8282B" strokeWidth="2" />
            <circle cx="378" cy="142" r="6" fill="#1A0F0F" stroke="#C9B6A4" strokeWidth="1.5" />
            <circle cx="396" cy="222" r="10" fill="#7A1E20" stroke="#E6E1D6" strokeWidth="1.4" />
          </g>

          {/* Terminal VASP Exit Node */}
          <g onClick={() => setActiveLayer('shap')} className="cursor-pointer">
            <circle cx="530" cy="266" r="32" fill="transparent" />
            <rect
              x="514"
              y="250"
              width="32"
              height="32"
              rx="4"
              fill={activeLayer === 'shap' ? '#7A1E20' : '#2B1113'}
              stroke={activeLayer === 'shap' ? '#38BDF8' : '#A8282B'}
              strokeWidth="1.8"
            />
            <circle cx="516" cy="90" r="6" fill="#C9B6A4" fillOpacity="0.6" />
          </g>
        </svg>

        {interactive && (
          <div className="relative z-10 border-t border-skeleton-blood/70 bg-black/95 px-4 py-3 flex flex-col gap-2">
            <div className="flex flex-wrap gap-1.5">
              {TRACE_STAGES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveLayer(st.id);
                  }}
                  className={`px-2.5 py-1 rounded text-[10px] font-mono uppercase tracking-wider border transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-crimson ${
                    activeLayer === st.id
                      ? 'border-brand-crimson-bright bg-brand-crimson/25 text-white'
                      : 'border-skeleton-blood text-skeleton-bone/70 hover:text-white'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
            <p className="font-mono text-[11px] leading-relaxed text-skeleton-bone/90">
              {activeStage.detail}
            </p>
          </div>
        )}
      </div>
    );
  }

  switch (kind) {
    case 'mirror':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" fill="none" aria-label={`${title} risk and route topology diagram`}>
          <rect width="640" height="360" fill="#080708" />
          <ellipse cx="230" cy="145" rx="95" ry="62" stroke="#2B1113" strokeWidth="1.5" />
          <ellipse cx="230" cy="145" rx="58" ry="38" stroke="#7A1E20" strokeOpacity="0.55" strokeWidth="1.2" />
          <ellipse cx="430" cy="225" rx="110" ry="70" stroke="#2B1113" strokeWidth="1.5" />
          <ellipse cx="430" cy="225" rx="64" ry="40" stroke="#7A1E20" strokeOpacity="0.55" strokeWidth="1.2" />
          <path d="M64 285 C155 275 265 245 315 178 C365 112 455 88 576 74" stroke="#A8282B" strokeWidth="2.4" />
          <path d="M64 285 C180 185 320 185 576 74" stroke="#C9B6A4" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 5" />
          <circle cx="64" cy="285" r="7" fill="#E6E1D6" />
          <circle cx="576" cy="74" r="7" fill="#A8282B" />
        </svg>
      );

    case 'phantom':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" fill="none" aria-label={`${title} deception network visual`}>
          <rect width="640" height="360" fill="#080708" />
          <path d="M100 90 L320 180 L540 90 M100 270 L320 180 L540 270" stroke="#2B1113" strokeWidth="1.5" />
          <circle cx="320" cy="180" r="88" stroke="#C9B6A4" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 6" />
          <circle cx="320" cy="180" r="48" stroke="#7A1E20" strokeWidth="1.4" />
          {[
            [168, 122],
            [472, 122],
            [168, 238],
            [472, 238],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="12" stroke="#C9B6A4" strokeOpacity="0.35" strokeWidth="1" />
              <circle cx={cx} cy={cy} r="4" fill="#A8282B" />
            </g>
          ))}
          <circle cx="320" cy="180" r="6" fill="#E6E1D6" />
        </svg>
      );

    case 'genesis':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" fill="none" aria-label={`${title} polyhedral architecture visual`}>
          <rect width="640" height="360" fill="#080708" />
          <polygon points="320,46 440,145 395,294 245,294 200,145" stroke="#C9B6A4" strokeOpacity="0.45" strokeWidth="1.4" />
          <polygon points="320,86 404,158 372,262 268,262 236,158" fill="#1A0F0F" stroke="#7A1E20" strokeWidth="1.6" />
          <line x1="320" y1="46" x2="320" y2="294" stroke="#7A1E20" strokeOpacity="0.6" strokeWidth="1" />
          <line x1="200" y1="145" x2="440" y2="145" stroke="#C9B6A4" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="320" cy="172" r="10" fill="#A8282B" />
        </svg>
      );

    case 'xaden':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" fill="none" aria-label={`${title} intelligence monolith diagram`}>
          <rect width="640" height="360" fill="#080708" />
          <circle cx="320" cy="180" r="118" stroke="#2B1113" strokeWidth="1.2" />
          <circle cx="320" cy="180" r="82" stroke="#C9B6A4" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 4" />
          <rect x="284" y="64" width="72" height="232" rx="4" fill="#1A0F0F" stroke="#7A1E20" strokeWidth="1.4" />
          <line x1="160" y1="180" x2="480" y2="180" stroke="#7A1E20" strokeOpacity="0.55" strokeWidth="1" />
          <circle cx="320" cy="180" r="6" fill="#38BDF8" fillOpacity="0.9" />
        </svg>
      );

    case 'project-red':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" fill="none" aria-label={`${title} crimson archival seal visual`}>
          <rect width="640" height="360" fill="#0B0506" />
          <circle cx="320" cy="180" r="126" stroke="#3D1017" strokeWidth="1.2" />
          <circle cx="320" cy="180" r="88" stroke="#7A1E20" strokeWidth="1.6" strokeDasharray="6 4" />
          <circle cx="320" cy="180" r="46" fill="#2B1113" fillOpacity="0.65" stroke="#A8282B" strokeWidth="1.8" />
          <path d="M180 180 H260 M380 180 H460 M320 62 V122 M320 238 V298" stroke="#A8282B" strokeOpacity="0.6" strokeWidth="1.1" />
          <circle cx="320" cy="180" r="10" fill="#A8282B" />
          <circle cx="320" cy="180" r="3.5" fill="#E8E0D3" />
        </svg>
      );

    case 'nexaverse':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" fill="none" aria-label={`${title} constellation ecosystem diagram`}>
          <rect width="640" height="360" fill="#080708" />
          <circle cx="320" cy="180" r="110" stroke="#2B1113" strokeWidth="1.2" strokeDasharray="3 6" />
          <path d="M160 110 L320 180 L490 120 M190 265 L320 180 L470 250" stroke="#7A1E20" strokeOpacity="0.65" strokeWidth="1.3" />
          <circle cx="160" cy="110" r="8" fill="#1A0F0F" stroke="#C9B6A4" strokeWidth="1.2" />
          <circle cx="490" cy="120" r="8" fill="#1A0F0F" stroke="#C9B6A4" strokeWidth="1.2" />
          <circle cx="190" cy="265" r="8" fill="#1A0F0F" stroke="#C9B6A4" strokeWidth="1.2" />
          <circle cx="470" cy="250" r="8" fill="#1A0F0F" stroke="#C9B6A4" strokeWidth="1.2" />
          <circle cx="320" cy="180" r="18" fill="#7A1E20" fillOpacity="0.35" stroke="#A8282B" strokeWidth="1.6" />
          <circle cx="320" cy="180" r="5" fill="#E6E1D6" />
        </svg>
      );

    case 'drishti':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" fill="none" aria-label={`${title} situational vision radar`}>
          <rect width="640" height="360" fill="#080708" />
          <circle cx="320" cy="180" r="130" stroke="#2B1113" strokeWidth="1" />
          <circle cx="320" cy="180" r="86" stroke="#7A1E20" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="4 4" />
          <path d="M320 180 L452 94 A155 155 0 0 1 464 238 Z" fill="#A8282B" fillOpacity="0.16" />
          <line x1="320" y1="180" x2="452" y2="94" stroke="#A8282B" strokeWidth="1.4" />
          <circle cx="412" cy="146" r="5" fill="#FF6B35" />
          <circle cx="320" cy="180" r="6" fill="#E6E1D6" />
        </svg>
      );

    case 'harvey':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" fill="none" aria-label={`${title} compliance verification matrix`}>
          <rect width="640" height="360" fill="#080708" />
          <rect x="148" y="66" width="344" height="228" fill="#11090A" stroke="#7A1E20" strokeWidth="1.4" />
          <path d="M188 124 H390 M188 164 H452 M188 204 H352 M188 244 H420" stroke="#C9B6A4" strokeOpacity="0.4" strokeWidth="1.4" />
          <circle cx="448" cy="116" r="22" stroke="#A8282B" strokeWidth="1.6" />
          <path d="M439 116 L445 122 L458 108" stroke="#E6E1D6" strokeWidth="1.6" />
        </svg>
      );

    case 'luvion':
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" fill="none" aria-label={`${title} credential ledger chain`}>
          <rect width="640" height="360" fill="#080708" />
          <path d="M120 180 H520" stroke="#7A1E20" strokeWidth="1.5" strokeDasharray="4 4" />
          <rect x="110" y="136" width="92" height="88" stroke="#C9B6A4" strokeOpacity="0.5" strokeWidth="1.2" fill="#140A0B" />
          <rect x="274" y="136" width="92" height="88" stroke="#A8282B" strokeWidth="1.6" fill="#1A0F0F" />
          <rect x="438" y="136" width="92" height="88" stroke="#C9B6A4" strokeOpacity="0.5" strokeWidth="1.2" fill="#140A0B" />
          <circle cx="320" cy="180" r="8" fill="#A8282B" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 640 360" className="w-full h-full" fill="none" aria-label={`${title} systems schematic`}>
          <rect width="640" height="360" fill="#080708" />
          <rect x="88" y="64" width="464" height="232" stroke="#2B1113" strokeWidth="1.2" />
          <path d="M88 180 H552 M320 64 V296" stroke="#2B1113" strokeWidth="1" />
          <circle cx="320" cy="180" r="52" stroke="#7A1E20" strokeWidth="1.5" />
          <circle cx="320" cy="180" r="6" fill="#A8282B" />
        </svg>
      );
  }
};
