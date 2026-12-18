import React, { useId, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  Github,
  Instagram,
  Loader2,
  Mail,
  Moon,
  RotateCcw,
  Send,
} from 'lucide-react';
import { useWorldModeController } from '@/shared/world/WorldModeController';
import { useIntroController } from '@/shared/intro/IntroController';
import { useTransitionEngine } from '@/shared/transitions/TransitionEngine';
import { dispatchCorrespondence } from '@/shared/contact/correspondenceService';
import { SITE_CONFIG } from '@/shared/seo/siteConfig';
import { PART1_ASSETS } from '@/shared/assets/AssetLoader';
import { EditorialSection } from '@/shared/ui/EditorialSection';
import { EnvironmentalBackdrop } from '@/shared/atmosphere/EnvironmentalBackdrop';
import { SplitHeadline } from '@/shared/typography/SplitHeadline';
import { MagneticElement } from '@/shared/interactions/MagneticElement';
import { ThreeDCardBody, ThreeDCardContainer, ThreeDCardItem } from '@/shared/ui/ThreeDCard';
import { Button, cn } from '@/shared/ui/Button';
import {
  correspondenceCopy,
  enterSkeletonCopy,
  humanIntroduction,
} from '../data/humanContent';

/**
 * 07 · Correspondence & 08 · Enter Skeleton World (#connection)
 * Stationery-grade correspondence letter + deliberate transition doorway into Skeleton World
 * using the existing WebGL burn transition engine.
 */
export const HumanConvergence: React.FC = () => {
  const { mode, selectWorld } = useWorldModeController();
  const { backToWorldSelection, replayIntro } = useIntroController();
  const { triggerTransition, isActive } = useTransitionEngine();

  const nameId = useId();
  const emailId = useId();
  const messageId = useId();
  const honeypotId = useId();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedLetter, setCopiedLetter] = useState(false);
  const [dispatchState, setDispatchState] = useState<
    | { kind: 'sent'; name: string; email: string; message: string }
    | { kind: 'unconfigured'; detail: string; name: string; email: string; message: string }
    | null
  >(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setFormError(null);
    setIsSubmitting(true);

    const result = await dispatchCorrespondence({
      name,
      email,
      message,
      website,
      realm: 'human',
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

  const handleEnterSkeletonWorld = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const originX = (rect.left + rect.width / 2) / Math.max(1, window.innerWidth);
    const originY = (rect.top + rect.height / 2) / Math.max(1, window.innerHeight);

    triggerTransition('human-to-skeleton', {
      originX,
      originY,
      sourceWorld: mode,
      targetWorld: 'skeleton',
      capturedScrollY: window.scrollY,
      onMidpoint: () => {
        selectWorld('skeleton');
        if (typeof window !== 'undefined') {
          window.history.pushState(null, '', '/skeleton');
        }
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      },
    });
  };

  return (
    <EditorialSection
      id="connection"
      ariaLabel="07 Correspondence and 08 Enter Skeleton World"
      className="py-24 sm:py-32 border-t border-human-sand/55 overflow-hidden"
    >
      <EnvironmentalBackdrop mood="human-library" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8 space-y-24 sm:space-y-32">
        {/* 07 · CORRESPONDENCE ("A LETTER, PERHAPS?") */}
        <div
          id="human-correspondence"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          {/* Left Letter Invitation & Authentic Channels */}
          <div className="lg:col-span-5 space-y-6">
            <p className="font-ui text-[11px] tracking-[0.26em] uppercase text-brand-crimson">
              {correspondenceCopy.kicker}
            </p>

            <SplitHeadline
              as="h2"
              mode="words"
              className="font-editorial text-4xl sm:text-5xl font-semibold tracking-[0.015em] text-human-ink leading-[1.06]"
            >
              {correspondenceCopy.title}
            </SplitHeadline>

            <p className="font-editorial text-lg sm:text-xl text-human-ink/85 leading-[1.78]">
              {correspondenceCopy.subtitle}
            </p>

            {/* Crimson Ink & Seal Ornament */}
            <div className="pt-4 border-t border-human-sand/70 space-y-4">
              <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-human-taupe">
                Direct Channels
              </p>

              <div className="flex flex-col gap-3 text-sm">
                <a
                  href={humanIntroduction.identityMeta.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-human-ink hover:text-brand-crimson transition-colors w-fit"
                >
                  <Github size={15} className="text-brand-crimson" />
                  <span>GitHub &middot; {humanIntroduction.identityMeta.githubHandle}</span>
                </a>

                <a
                  href={humanIntroduction.identityMeta.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-human-ink hover:text-brand-crimson transition-colors w-fit"
                >
                  <Instagram size={15} className="text-brand-crimson" />
                  <span>Instagram &middot; {humanIntroduction.identityMeta.instagram}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Parchment Stationery Letter Form */}
          <div className="lg:col-span-7">
            <div className="relative rounded-sm border border-human-sand/90 bg-human-bone-white p-6 sm:p-9 shadow-human-card">
              {/* Crimson Corner Hairline & Seal Stamp */}
              <div className="flex items-center justify-between border-b border-human-sand/70 pb-4 mb-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-crimson">
                    {correspondenceCopy.sealNote}
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-human-ink mt-1">
                    Leave a Letter
                  </h3>
                </div>
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full border border-brand-crimson/40 bg-brand-crimson/10 flex items-center justify-center text-brand-crimson"
                >
                  <Mail size={16} />
                </span>
              </div>

              {dispatchState ? (
                <div role="status" aria-live="polite" className="py-4 space-y-5">
                  {dispatchState.kind === 'sent' ? (
                    <>
                      <div className="inline-flex items-center gap-2 text-brand-crimson font-ui text-xs uppercase tracking-[0.2em]">
                        <CheckCircle2 size={16} />
                        <span>Letter Delivered</span>
                      </div>

                      <p className="font-editorial text-lg text-human-ink/90 leading-relaxed">
                        Thank you, <strong>{dispatchState.name}</strong>. Your message has been
                        transmitted cleanly.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="inline-flex items-center gap-2 text-brand-crimson font-ui text-xs uppercase tracking-[0.2em]">
                        <AlertTriangle size={16} />
                        <span>Email Delivery Endpoint Pending Configuration</span>
                      </div>

                      <p className="font-editorial text-base text-human-ink/85 leading-relaxed">
                        {dispatchState.detail}
                      </p>

                      <div className="p-3.5 rounded-sm border border-human-sand bg-human-parchment/45 text-[11px] font-mono text-human-ink/80 space-y-1">
                        <p>Required Vercel environment variables for automatic delivery:</p>
                        <p className="text-brand-crimson">
                          BREVO_API_KEY (or RESEND_API_KEY) + CONTACT_TO_EMAIL
                        </p>
                      </div>
                    </>
                  )}

                  <div className="flex flex-wrap gap-3 pt-2">
                    {dispatchState.kind === 'unconfigured' && SITE_CONFIG.contactEmail && (
                      <a
                        href={`mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
                          `SAKHO115 Letter from ${dispatchState.name}`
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
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-human-sand text-xs font-ui tracking-[0.18em] uppercase text-human-ink hover:border-brand-crimson transition-colors"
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
                      className="px-4 py-2.5 rounded-full border border-human-sand text-xs font-ui tracking-[0.18em] uppercase text-human-ink hover:border-brand-crimson transition-colors"
                    >
                      Write Another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {formError && (
                    <div
                      role="alert"
                      className="px-3.5 py-2.5 rounded-sm border border-brand-crimson bg-brand-crimson/10 text-xs font-ui text-brand-crimson"
                    >
                      {formError}
                    </div>
                  )}

                  {/* Honeypot bot protection field */}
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={nameId}
                        className="block text-[10px] font-mono uppercase tracking-[0.2em] mb-1.5 text-human-taupe"
                      >
                        Name
                      </label>
                      <input
                        id={nameId}
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-sm border border-human-sand bg-human-parchment/30 text-sm text-human-ink placeholder:text-human-taupe/55 focus:outline-none focus:ring-2 focus:ring-brand-crimson/55"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={emailId}
                        className="block text-[10px] font-mono uppercase tracking-[0.2em] mb-1.5 text-human-taupe"
                      >
                        Email
                      </label>
                      <input
                        id={emailId}
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-sm border border-human-sand bg-human-parchment/30 text-sm text-human-ink placeholder:text-human-taupe/55 focus:outline-none focus:ring-2 focus:ring-brand-crimson/55"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={messageId}
                      className="block text-[10px] font-mono uppercase tracking-[0.2em] mb-1.5 text-human-taupe"
                    >
                      Message
                    </label>
                    <textarea
                      id={messageId}
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write whatever is on your mind..."
                      className="w-full px-3.5 py-2.5 rounded-sm border border-human-sand bg-human-parchment/30 text-sm text-human-ink placeholder:text-human-taupe/55 focus:outline-none focus:ring-2 focus:ring-brand-crimson/55"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
                      {isSubmitting ? (
                        <>
                          <Loader2 size={14} className="mr-2 animate-spin" />
                          <span>Sending&hellip;</span>
                        </>
                      ) : (
                        <>
                          <span>Send Letter</span>
                          <Send size={14} className="ml-2" />
                        </>
                      )}
                    </Button>
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-human-taupe">
                      Spam-guarded correspondence dispatch
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* 08 · ENTER SKELETON WORLD */}
        <div
          id="human-enter-skeleton"
          className="pt-16 sm:pt-20 border-t border-human-sand/75 text-center max-w-3xl mx-auto space-y-7"
        >
          <div className="mx-auto w-24">
            <ThreeDCardContainer tone="human" maxTiltDeg={5}>
              <ThreeDCardBody className="p-2 rounded-full border border-human-sand/60 bg-human-parchment/60">
                <ThreeDCardItem translateZ={26}>
                  <img
                    src={PART1_ASSETS.artwork.botanicalRoses.src}
                    alt="Crimson rose botanical emblem marking the threshold between worlds"
                    loading="lazy"
                    className="w-20 h-20 object-contain mx-auto opacity-90"
                  />
                </ThreeDCardItem>
              </ThreeDCardBody>
            </ThreeDCardContainer>
          </div>

          <p className="font-ui text-[11px] tracking-[0.28em] uppercase text-brand-crimson">
            {enterSkeletonCopy.kicker}
          </p>

          <SplitHeadline
            as="h2"
            mode="words"
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.015em] text-human-ink leading-[1.05]"
          >
            {enterSkeletonCopy.title}
          </SplitHeadline>

          <p className="font-editorial italic text-xl sm:text-2xl text-human-taupe max-w-2xl mx-auto leading-relaxed">
            {enterSkeletonCopy.subtitle}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <MagneticElement>
              <button
                type="button"
                data-cursor="SWITCH"
                onClick={handleEnterSkeletonWorld}
                disabled={isActive}
                className={cn(
                  'inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-human-ink/40 bg-human-ink text-human-bone-white text-xs font-ui tracking-[0.22em] uppercase hover:bg-brand-crimson hover:border-brand-crimson transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson'
                )}
              >
                <Moon size={14} />
                <span>{enterSkeletonCopy.ctaLabel} &rarr;</span>
              </button>
            </MagneticElement>

            <button
              type="button"
              onClick={backToWorldSelection}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-human-sand text-xs font-ui tracking-[0.2em] uppercase text-human-taupe hover:border-brand-crimson hover:text-human-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
            >
              <Compass size={14} />
              <span>Choose World</span>
            </button>

            <button
              type="button"
              onClick={replayIntro}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-human-sand text-xs font-ui tracking-[0.2em] uppercase text-human-taupe hover:border-brand-crimson hover:text-human-ink transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
            >
              <RotateCcw size={13} />
              <span>Replay Intro</span>
            </button>
          </div>
        </div>
      </div>
    </EditorialSection>
  );
};

export default HumanConvergence;
