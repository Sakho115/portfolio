import React, { Suspense, useEffect, useId, useRef, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Github,
  Loader2,
  Mail,
  Moon,
  RotateCcw,
  Send,
  Sun,
} from 'lucide-react';
import { useWorldModeController } from '@/shared/world/WorldModeController';
import { useIntroController } from '@/shared/intro/IntroController';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { useQualityTier } from '@/shared/performance/QualityTierContext';
import { useTransitionEngine } from '@/shared/transitions/TransitionEngine';
import { dispatchCorrespondence } from '@/shared/contact/correspondenceService';
import { SITE_CONFIG } from '@/shared/seo/siteConfig';
import { Button, cn } from '@/shared/ui/Button';
import { EnvironmentalBackdrop } from '@/shared/atmosphere/EnvironmentalBackdrop';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { MagneticElement } from '@/shared/interactions/MagneticElement';
import { AstrolabeFallback } from './components/AstrolabeFallback';
import { EquilibriumCubeFallback } from './components/EquilibriumCubeFallback';

const LazyAstrolabeCanvas = React.lazy(() => import('./scene/AstrolabeCanvas'));
const LazyGlassCubeStage = React.lazy(() => import('./scene/GlassCubeStage'));

type PoleFocus = 'human' | 'equilibrium' | 'skeleton';

/**
 * PART 4: CONVERGENCE & FINAL EXPERIENCE
 * - Human World: Mechanical Equilibrium frosted-glass sculpture gallery installation.
 * - Skeleton World: Gothic Equilibrium Astrolabe centerpiece, paired with correspondence dispatch.
 */
export const ConnectionSection: React.FC = () => {
  const { mode, isSkeleton, selectWorld } = useWorldModeController();
  const { backToWorldSelection, replayIntro } = useIntroController();
  const { prefersReducedMotion } = useAccessibility();
  const {
    effectiveTier,
    adaptiveProfile,
    allowWebGL,
    allowWebGL2,
    allowPostprocessing,
    isCompactViewport,
    maxDpr,
    isTabHidden,
  } = useQualityTier();
  const { triggerTransition, isActive } = useTransitionEngine();

  const [focusPole, setFocusPole] = useState<PoleFocus>('equilibrium');
  const [inView, setInView] = useState(false);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Accessible form state
  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const honeypotId = useId();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedLetter, setCopiedLetter] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [dispatchState, setDispatchState] = useState<
    | { kind: 'sent'; name: string; email: string; message: string }
    | { kind: 'unconfigured'; detail: string; name: string; email: string; message: string }
    | null
  >(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      setHasEnteredView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEnteredView(true);
        }
      },
      { rootMargin: '180px', threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isSkeleton]);

  const handleCrossWorld = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / Math.max(1, window.innerWidth);
    const originY = (rect.top + rect.height / 2) / Math.max(1, window.innerHeight);

    const nextWorld = isSkeleton ? 'human' : 'skeleton';
    const preset = nextWorld === 'skeleton' ? 'human-to-skeleton' : 'skeleton-to-human';

    triggerTransition(preset, {
      originX,
      originY,
      sourceWorld: mode,
      targetWorld: nextWorld,
      capturedScrollY: window.scrollY,
      onMidpoint: () => {
        selectWorld(nextWorld);
        if (typeof window !== 'undefined') {
          window.history.pushState(null, '', `/${nextWorld}`);
        }
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      },
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setFormError(null);
    setIsSubmitting(true);

    const result = await dispatchCorrespondence({
      name,
      email,
      message,
      website,
      realm: isSkeleton ? 'skeleton' : 'human',
    });

    setIsSubmitting(false);

    if (result.status === 'error') {
      setFormError(result.detail);
      return;
    }

    if (result.status === 'unconfigured') {
      setDispatchState({
        kind: 'unconfigured',
        detail: result.detail,
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });
      return;
    }

    setDispatchState({
      kind: 'sent',
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
  };

  return (
    <section
      aria-label="Part 4 Convergence and Collaboration"
      className={cn(
        'relative py-24 sm:py-32 border-t transition-colors duration-world ease-cinematic overflow-hidden',
        isSkeleton
          ? 'border-skeleton-blood/70 bg-gradient-to-b from-skeleton-void via-[#120A0B] to-black text-skeleton-ash'
          : 'border-human-sand/70 bg-gradient-to-b from-human-bone-white via-human-parchment/35 to-human-parchment/60 text-human-ink'
      )}
    >
      <EnvironmentalBackdrop mood="convergence-horizon" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
        {/* Chapter Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div
            className={cn(
              'inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full border text-[10px] font-mono uppercase tracking-[0.22em]',
              isSkeleton
                ? 'border-brand-crimson/55 bg-brand-crimson/10 text-brand-crimson-bright'
                : 'border-brand-crimson/35 bg-brand-crimson/5 text-brand-crimson'
            )}
          >
            <Compass size={12} />
            <span>
              {isSkeleton ? 'Folio IV · Convergence' : 'Folio IV · Mechanical Equilibrium'}
            </span>
          </div>

          <SplitHeadline
            as="h2"
            mode="words"
            className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-[0.02em] leading-tight"
          >
            {isSkeleton ? 'Where Blood Meets Structure' : 'Mechanical Equilibrium'}
          </SplitHeadline>

          <p
            className={cn(
              'font-signature text-2xl sm:text-3xl',
              isSkeleton ? 'text-brand-crimson-bright' : 'text-brand-crimson'
            )}
          >
            {isSkeleton ? 'Two Worlds · One Mind' : 'Opposing Forces · Poised Stillness'}
          </p>

          <p
            className={cn(
              'font-editorial italic text-xl leading-relaxed max-w-2xl mx-auto',
              isSkeleton ? 'text-skeleton-bone/85' : 'text-human-taupe'
            )}
          >
            {isSkeleton
              ? '“Human creativity gives systems soul; structural obsession gives art permanence. Every project begins in stillness and resolves in precision.”'
              : '“Balance is not the absence of movement. It is the result of opposing forces finding stability.”'}
          </p>
        </div>

        {/* Asymmetric Dual-Identity Grid: Equilibrium Installation + Correspondence Dispatch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Skeleton Astrolabe OR Human World Frosted GlassCube Sculpture */}
          <div className={cn(isSkeleton ? 'lg:col-span-6' : 'lg:col-span-7', 'space-y-5')}>
            {isSkeleton ? (
              <div
                ref={stageRef}
                className="relative aspect-square max-h-[440px] w-full mx-auto rounded-2xl border overflow-hidden flex items-center justify-center border-skeleton-blood bg-[#0A0809] shadow-skeleton-card"
              >
                {/* Etched inner geometric border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-xl border border-skeleton-blood/45"
                />

                {allowWebGL && hasEnteredView ? (
                  <Suspense
                    fallback={
                      <AstrolabeFallback
                        mode={mode}
                        focusPole={focusPole}
                        reducedMotion={prefersReducedMotion}
                      />
                    }
                  >
                    <LazyAstrolabeCanvas
                      focusPole={focusPole}
                      allowPostprocessing={allowPostprocessing}
                      adaptiveProfile={adaptiveProfile}
                      maxDpr={maxDpr}
                      inView={inView}
                      isTabHidden={isTabHidden}
                    />
                  </Suspense>
                ) : (
                  <AstrolabeFallback
                    mode={mode}
                    focusPole={focusPole}
                    reducedMotion={prefersReducedMotion}
                  />
                )}

                <span className="pointer-events-none absolute bottom-4 left-6 font-mono text-[10px] tracking-[0.2em] uppercase text-skeleton-bone/55">
                  Equilibrium Mechanism &middot; {focusPole}
                </span>
              </div>
            ) : (
              <div className="space-y-4">
                <div
                  ref={stageRef}
                  className="relative w-full aspect-square max-w-[360px] sm:max-w-[540px] max-h-[380px] sm:max-h-[500px] mx-auto flex items-center justify-center overflow-visible"
                >
                  {allowWebGL2 && hasEnteredView ? (
                    <Suspense
                      fallback={
                        <EquilibriumCubeFallback
                          focusPole={focusPole}
                          reducedMotion={prefersReducedMotion}
                        />
                      }
                    >
                      <LazyGlassCubeStage
                        focusPole={focusPole}
                        effectiveTier={effectiveTier}
                        adaptiveProfile={adaptiveProfile}
                        maxDpr={maxDpr}
                        isCompactViewport={isCompactViewport}
                        prefersReducedMotion={prefersReducedMotion}
                      />
                    </Suspense>
                  ) : (
                    <EquilibriumCubeFallback
                      focusPole={focusPole}
                      reducedMotion={prefersReducedMotion}
                    />
                  )}
                </div>

                {/* Quiet editorial architectural specification line */}
                <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto border-t border-human-sand/65 pt-3 text-center">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-human-taupe/75">
                      Metaphor
                    </p>
                    <p className="font-editorial text-xs sm:text-sm text-human-ink mt-0.5">
                      Counter-Turn
                    </p>
                  </div>
                  <div className="border-x border-human-sand/50 px-2">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-human-taupe/75">
                      Poise
                    </p>
                    <p className="font-editorial text-xs sm:text-sm text-human-ink mt-0.5">
                      Vertex (1,1,1)
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-human-taupe/75">
                      Substance
                    </p>
                    <p className="font-editorial text-xs sm:text-sm text-human-ink mt-0.5">
                      Frosted Ivory
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Interactive Polarity Equilibrium Controls */}
            <div
              role="group"
              aria-label="Inspect convergence polarity"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {(
                [
                  { id: 'human', label: 'Human · Art' },
                  { id: 'equilibrium', label: 'Equilibrium' },
                  { id: 'skeleton', label: 'Skeleton · Systems' },
                ] as const
              ).map((pole) => {
                const selected = focusPole === pole.id;
                return (
                  <button
                    key={pole.id}
                    type="button"
                    onClick={() => setFocusPole(pole.id)}
                    aria-pressed={selected}
                    className={cn(
                      'px-3.5 py-1.5 rounded-full border text-[10px] font-mono uppercase tracking-[0.18em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
                      selected
                        ? 'bg-brand-crimson border-brand-crimson-bright text-white'
                        : isSkeleton
                        ? 'border-skeleton-blood bg-skeleton-night/70 text-skeleton-bone hover:border-brand-crimson'
                        : 'border-human-sand bg-human-parchment/60 text-human-ink hover:border-brand-crimson'
                    )}
                  >
                    {pole.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Correspondence Letter / Dispatch Form */}
          <div className={isSkeleton ? 'lg:col-span-6' : 'lg:col-span-5'}>
            <div
              className={cn(
                'relative rounded-2xl border p-6 sm:p-8',
                isSkeleton
                  ? 'border-skeleton-blood bg-skeleton-night/60 shadow-skeleton-card'
                  : 'border-human-sand bg-human-bone-white shadow-human-card'
              )}
            >
              <div className="flex items-center justify-between border-b pb-4 mb-6 border-current/15">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson-bright">
                    {isSkeleton ? 'Direct Architectural Dispatch' : 'Editorial Correspondence'}
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold mt-1">
                    Initiate Dialogue
                  </h3>
                </div>
                <Mail
                  size={18}
                  className={isSkeleton ? 'text-skeleton-bone/65' : 'text-human-taupe'}
                />
              </div>

              {dispatchState ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-6 space-y-5 text-center sm:text-left"
                >
                  {dispatchState.kind === 'sent' ? (
                    <>
                      <div className="inline-flex items-center gap-2 text-brand-crimson-bright font-ui text-xs uppercase tracking-[0.2em]">
                        <CheckCircle2 size={16} />
                        <span>Correspondence Delivered</span>
                      </div>

                      <p className="font-editorial text-lg leading-relaxed">
                        Thank you, <strong>{dispatchState.name}</strong>. Your message has been
                        transmitted cleanly.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="inline-flex items-center gap-2 text-brand-crimson-bright font-ui text-xs uppercase tracking-[0.2em]">
                        <AlertTriangle size={16} />
                        <span>Email Delivery Endpoint Pending Configuration</span>
                      </div>

                      <p className="font-editorial text-base leading-relaxed opacity-90">
                        {dispatchState.detail}
                      </p>

                      <div className="p-3.5 rounded-lg border border-current/20 bg-black/25 text-[11px] font-mono space-y-1 text-left">
                        <p className="opacity-75">
                          Required Vercel environment variables for automatic email dispatch:
                        </p>
                        <p className="text-brand-crimson-bright">
                          BREVO_API_KEY (or RESEND_API_KEY) + CONTACT_TO_EMAIL
                        </p>
                      </div>
                    </>
                  )}

                  <div className="flex flex-wrap gap-3 pt-2">
                    {dispatchState.kind === 'unconfigured' && SITE_CONFIG.contactEmail && (
                      <a
                        href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                          `SAKHO115 Inquiry from ${dispatchState.name}`
                        )}&body=${encodeURIComponent(
                          `${dispatchState.message}\n\nReply-To: ${dispatchState.email}`
                        )}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-crimson text-human-bone-white text-xs font-ui tracking-[0.2em] uppercase hover:bg-brand-crimson-bright transition-colors"
                      >
                        <span>Open Mail Client</span>
                        <Send size={13} />
                      </a>
                    )}

                    {dispatchState.kind === 'unconfigured' && (
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard?.writeText(
                            `From: ${dispatchState.name} (${dispatchState.email})\n\n${dispatchState.message}`
                          );
                          setCopiedLetter(true);
                          window.setTimeout(() => setCopiedLetter(false), 2500);
                        }}
                        className={cn(
                          'inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-ui tracking-[0.18em] uppercase transition-colors',
                          isSkeleton
                            ? 'border-skeleton-blood text-skeleton-bone hover:border-brand-crimson'
                            : 'border-human-sand text-human-ink hover:border-brand-crimson'
                        )}
                      >
                        {copiedLetter ? <Check size={13} /> : <Copy size={13} />}
                        <span>{copiedLetter ? 'Copied Message' : 'Copy Message'}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setDispatchState(null);
                        setName('');
                        setEmail('');
                        setMessage('');
                        setWebsite('');
                      }}
                      className={cn(
                        'px-4 py-2.5 rounded-full border text-xs font-ui tracking-[0.18em] uppercase transition-colors',
                        isSkeleton
                          ? 'border-skeleton-blood text-skeleton-bone hover:border-brand-crimson'
                          : 'border-human-sand text-human-ink hover:border-brand-crimson'
                      )}
                    >
                      Compose Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {formError && (
                    <div
                      role="alert"
                      className="px-3.5 py-2.5 rounded-lg border border-brand-crimson bg-brand-crimson/10 text-xs font-ui text-brand-crimson-bright"
                    >
                      {formError}
                    </div>
                  )}

                  {/* Honeypot spam protection field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor={honeypotId}>Leave this field blank</label>
                    <input
                      id={honeypotId}
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={nameId}
                      className="block text-[10px] font-mono uppercase tracking-[0.2em] mb-1.5 opacity-75"
                    >
                      Identity / Name
                    </label>
                    <input
                      id={nameId}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name or organization"
                      className={cn(
                        'w-full px-4 py-2.5 rounded-xl border bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-brand-crimson/60',
                        isSkeleton
                          ? 'border-skeleton-blood text-skeleton-ash placeholder:text-skeleton-bone/40'
                          : 'border-human-sand text-human-ink placeholder:text-human-taupe/55'
                      )}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={emailId}
                      className="block text-[10px] font-mono uppercase tracking-[0.2em] mb-1.5 opacity-75"
                    >
                      Email Coordinates
                    </label>
                    <input
                      id={emailId}
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@domain.com"
                      className={cn(
                        'w-full px-4 py-2.5 rounded-xl border bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-brand-crimson/60',
                        isSkeleton
                          ? 'border-skeleton-blood text-skeleton-ash placeholder:text-skeleton-bone/40'
                          : 'border-human-sand text-human-ink placeholder:text-human-taupe/55'
                      )}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={messageId}
                      className="block text-[10px] font-mono uppercase tracking-[0.2em] mb-1.5 opacity-75"
                    >
                      Message / Inquiry
                    </label>
                    <textarea
                      id={messageId}
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Architecture collaboration, AI research, editorial web craft, or conversation..."
                      className={cn(
                        'w-full px-4 py-2.5 rounded-xl border bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-brand-crimson/60',
                        isSkeleton
                          ? 'border-skeleton-blood text-skeleton-ash placeholder:text-skeleton-bone/40'
                          : 'border-human-sand text-human-ink placeholder:text-human-taupe/55'
                      )}
                    />
                  </div>

                  <Button type="submit" variant="primary" className="w-full" size="md" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="mr-2 animate-spin" />
                        <span>Transmitting&hellip;</span>
                      </>
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send size={14} className="ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              )}

              {/* Verified Channel Coordinates */}
              <div className="mt-6 pt-5 border-t border-current/15 flex flex-wrap items-center justify-between gap-3 text-xs">
                <a
                  href="https://github.com/Sakho115"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono uppercase tracking-[0.16em] opacity-80 hover:opacity-100 hover:text-brand-crimson-bright transition-colors"
                >
                  <Github size={15} />
                  <span>GitHub &middot; Sakho115</span>
                </a>

                <span className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-60">
                  Handle &middot; @stxr.light.11
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Deliberate Epilogue Loop Actions */}
        <div className="pt-8 border-t border-current/15 flex flex-wrap items-center justify-center gap-4">
          <MagneticElement>
            <button
              type="button"
              data-cursor="SWITCH"
              onClick={handleCrossWorld}
              disabled={isActive}
              className={cn(
                'inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border text-xs font-ui tracking-[0.2em] uppercase transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
                isSkeleton
                  ? 'border-human-sand/55 text-human-bone-white hover:border-brand-crimson-bright hover:bg-brand-crimson/15'
                  : 'border-human-ink/30 text-human-ink hover:border-brand-crimson hover:text-brand-crimson'
              )}
            >
              {isSkeleton ? <Sun size={14} /> : <Moon size={14} />}
              <span>{isSkeleton ? 'Cross to Human World' : 'Cross to Skeleton World'}</span>
            </button>
          </MagneticElement>

          <button
            type="button"
            onClick={backToWorldSelection}
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-ui tracking-[0.2em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
              isSkeleton
                ? 'border-skeleton-blood text-skeleton-bone hover:border-brand-crimson'
                : 'border-human-sand text-human-taupe hover:border-brand-crimson hover:text-human-ink'
            )}
          >
            <Compass size={14} />
            <span>Choose World</span>
          </button>

          <button
            type="button"
            onClick={replayIntro}
            className={cn(
              'inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-ui tracking-[0.2em] uppercase transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson',
              isSkeleton
                ? 'border-skeleton-blood text-skeleton-bone hover:border-brand-crimson'
                : 'border-human-sand text-human-taupe hover:border-brand-crimson hover:text-human-ink'
            )}
          >
            <RotateCcw size={13} />
            <span>Replay Intro</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ConnectionSection;
