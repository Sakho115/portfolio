import React, { useEffect, useRef } from 'react';
import { LazyMotion, domAnimation, m, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Compass, Layers, ShieldAlert, Wrench, X } from 'lucide-react';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { cn } from '@/shared/ui/Button';
import { SkeletonProject } from '../data/skeletonContent';
import { ProjectVisualPlate } from '../components/ProjectVisualPlate';

export interface ProjectDetailModalProps {
  project: SkeletonProject | null;
  onClose: () => void;
}

/**
 * Full Phase 06 Technical Dossier Dialog with distinct per-project architecture framing,
 * honest status signaling, keyboard Escape + focus restoration, and zero fabricated metrics.
 */
export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const { prefersReducedMotion } = useAccessibility();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [project, onClose]);

  const isEditorialSplit = project?.visualType === 'mirror' || project?.visualType === 'luvion';

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence>
        {project && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={project.fullName}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm overflow-y-auto p-3 sm:p-8 flex items-start justify-center"
          >
            <m.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto max-w-4xl w-full rounded-2xl bg-skeleton-void text-skeleton-ash border border-skeleton-blood shadow-[0_24px_90px_rgba(0,0,0,0.92)] overflow-hidden"
            >
              {/* Visual Plate Header */}
              <div className="relative aspect-[16/10] sm:aspect-[21/9] min-h-[230px] w-full border-b border-skeleton-blood/80 overflow-hidden bg-black">
                <ProjectVisualPlate
                  kind={project.visualType}
                  title={project.name}
                  interactive={project.visualType === 'blackwall' || project.visualType === 'trace'}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-skeleton-void/95 via-transparent to-black/35"
                />

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project dossier"
                  className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/80 border border-white/20 text-skeleton-ash hover:border-brand-crimson-bright hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
                >
                  <X size={16} />
                </button>

                <div className="pointer-events-none absolute top-4 left-5 sm:left-6 z-20 flex flex-wrap items-center gap-2.5 pr-14">
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand-crimson-bright">
                    {project.code} &middot; {project.category}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full border border-brand-crimson/60 bg-black/80 text-[10px] font-mono uppercase tracking-[0.18em] text-skeleton-ash">
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Dossier Body */}
              <div className="p-6 sm:p-8 space-y-7">
                <div className={cn('space-y-2', isEditorialSplit ? 'border-b border-skeleton-blood/60 pb-6' : '')}>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-white">
                    {project.name}
                  </h3>
                  <p className="font-ui text-xs uppercase tracking-[0.2em] text-skeleton-bone/65">
                    {project.fullName}
                  </p>
                  <p className="font-editorial text-xl text-skeleton-ash/90 leading-relaxed pt-1">
                    {project.overview}
                  </p>
                </div>

                {/* Motivation & Proposed Direction */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-5 rounded-xl border border-skeleton-blood/70 bg-skeleton-night/50 space-y-2">
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-crimson-bright">
                      Problem &amp; Motivation
                    </h4>
                    <p className="font-ui text-sm text-skeleton-bone/85 leading-relaxed">
                      {project.problem}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl border border-skeleton-blood/70 bg-skeleton-night/50 space-y-2">
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-crimson-bright">
                      Proposed Solution &amp; Approach
                    </h4>
                    <p className="font-ui text-sm text-skeleton-bone/85 leading-relaxed">
                      {project.proposedApproach}
                    </p>
                  </div>
                </div>

                {/* Separate Experiments Index when Project Red / Experimental Tracks */}
                {project.experimentsBreakdown && project.experimentsBreakdown.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson-bright">
                      <Layers size={12} />
                      <span>Distinct Experimental Tracks (Separated Non-Merged Entities)</span>
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {project.experimentsBreakdown.map((track) => (
                        <div
                          key={track.name}
                          className="p-4 rounded-xl border border-skeleton-blood/75 bg-black/45 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-editorial text-lg font-semibold text-white">
                              {track.name}
                            </span>
                          </div>
                          <span className="inline-block font-mono text-[9.5px] uppercase tracking-[0.16em] text-brand-crimson-bright">
                            {track.status}
                          </span>
                          <p className="font-ui text-xs text-skeleton-ash/90 leading-relaxed">
                            {track.focus}
                          </p>
                          <p className="font-ui text-[11px] text-skeleton-bone/65 leading-relaxed">
                            {track.notes}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.workflow && project.workflow.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson-bright">
                      System Workflow
                    </h4>
                    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {project.workflow.map((step, idx) => (
                        <li
                          key={step}
                          className="p-3 rounded-lg border border-skeleton-blood/60 bg-black/40 text-xs font-ui text-skeleton-ash/90 flex items-start gap-2.5"
                        >
                          <span className="font-mono text-[10px] text-brand-crimson-bright pt-0.5">
                            0{idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {project.architecture.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson-bright">
                      <Layers size={12} />
                      <span>{project.architectureLabel ?? 'Architecture Direction'}</span>
                    </h4>
                    <ul className="space-y-2">
                      {project.architecture.map((layer) => (
                        <li
                          key={layer}
                          className="px-4 py-2.5 rounded-lg border border-skeleton-blood/60 bg-skeleton-night/35 text-xs sm:text-sm font-ui text-skeleton-bone/90"
                        >
                          {layer}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.securityConsiderations && project.securityConsiderations.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson-bright">
                      <ShieldAlert size={12} />
                      <span>Security &amp; Boundary Considerations</span>
                    </h4>
                    <ul className="space-y-1.5 list-disc list-inside text-sm font-ui text-skeleton-bone/85">
                      {project.securityConsiderations.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Engineering Decisions + Challenges & Limitations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="p-5 rounded-xl border border-skeleton-blood/65 bg-black/45 space-y-2">
                    <h4 className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B08A42]">
                      <Wrench size={12} />
                      <span>Engineering Decisions</span>
                    </h4>
                    <p className="font-ui text-xs sm:text-sm text-skeleton-bone/85 leading-relaxed">
                      {project.designDecisions}
                    </p>
                  </div>

                  <div className="p-5 rounded-xl border border-skeleton-blood/65 bg-black/45 space-y-2">
                    <h4 className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B08A42]">
                      <Compass size={12} />
                      <span>Challenges &amp; Limitations</span>
                    </h4>
                    <p className="font-ui text-xs sm:text-sm text-skeleton-bone/85 leading-relaxed">
                      {project.challenges}
                    </p>
                  </div>
                </div>

                {/* Technology Stack */}
                <div className="space-y-2.5">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-skeleton-bone/60">
                    Verified Stack &amp; Technical Areas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-md border border-skeleton-blood bg-skeleton-night/60 font-mono text-[11px] text-skeleton-bone"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Current Progress & Future Direction */}
                <div className="p-5 rounded-xl border border-brand-crimson/35 bg-brand-crimson/5 grid grid-cols-1 md:grid-cols-2 gap-5 text-xs leading-relaxed">
                  <div className="space-y-1.5">
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-crimson-bright">
                      Current Progress
                    </h4>
                    <p className="font-ui text-skeleton-bone/85">{project.currentStatusNotes}</p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-crimson-bright">
                      Future Direction
                    </h4>
                    <p className="font-ui text-skeleton-bone/85">{project.futureDirection}</p>
                  </div>
                </div>

                {/* External Links (Rendered strictly when verified URL exists) */}
                {(project.githubUrl || project.liveDemoUrl) && (
                  <div className="pt-2 border-t border-skeleton-blood/60 flex flex-wrap gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-ui tracking-[0.2em] uppercase text-skeleton-ash hover:text-brand-crimson-bright transition-colors"
                      >
                        <span>GitHub Profile &amp; Repositories</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-ui tracking-[0.2em] uppercase text-skeleton-ash hover:text-brand-crimson-bright transition-colors"
                      >
                        <span>Live Deployment</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
};
