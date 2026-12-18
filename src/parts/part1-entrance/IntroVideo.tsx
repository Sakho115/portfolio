import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PART1_ASSETS, scheduleIdlePreload } from '@/shared/assets/AssetLoader';
import { useResponsive } from '@/shared/responsive/useResponsive';
import { formatVideoTime, useVideoController } from '@/shared/intro/VideoController';

export interface IntroVideoProps {
  onComplete: () => void;
  onSkip: () => void;
  autoStart?: boolean;
}

type FullscreenContainer = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

type VideoWithWebkitFs = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
};

type LockableOrientation = ScreenOrientation & {
  lock?: (orientation: 'landscape' | 'portrait' | 'any' | 'natural') => Promise<void>;
  unlock?: () => void;
};

/**
 * IntroVideo — Edge-to-Edge Fullscreen Cinema Sequence (Stage 4)
 * - Uses shared VideoController with accessible auto-hiding gothic transport controls
 *   (Play/Pause, Mute, Seek Progress, Fullscreen, Skip).
 * - Supports browser Fullscreen API + ScreenOrientation landscape lock with graceful fallback
 *   & rotate-device guidance when OS/browser restricts orientation locking.
 */
export const IntroVideo: React.FC<IntroVideoProps> = ({
  onComplete,
  onSkip,
  autoStart = true,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const completedRef = useRef(false);
  const hideTimerRef = useRef<number | null>(null);

  const { isMobile, isTablet, isTouchDevice } = useResponsive();
  const isTouchEnvironment = isMobile || isTablet || isTouchDevice;

  const [controlsVisible, setControlsVisible] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPortrait, setIsPortrait] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerHeight > window.innerWidth : false
  );
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [orientationNotice, setOrientationNotice] = useState<string | null>(null);

  const finishOnce = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  const handleSkipSafe = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onSkip();
  }, [onSkip]);

  const {
    videoRef,
    isPlaying,
    isMuted,
    currentTime,
    duration,
    progress,
    isLoading,
    hasError,
    play,
    togglePlay,
    toggleMute,
    seek,
  } = useVideoController({
    onComplete: finishOnce,
    onSkip: handleSkipSafe,
    initialMuted: true,
  });

  // Pre-warm world-selection assets softly during cinema playback
  useEffect(() => {
    return scheduleIdlePreload([
      PART1_ASSETS.artwork.darkRuinsBackdrop.src,
      PART1_ASSETS.artwork.hs002HumanHero.src,
      PART1_ASSETS.artwork.sk002SkeletonHero.src,
    ]);
  }, []);

  // Track viewport orientation & fullscreen state accurately across iOS/Android/Desktop
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const syncOrientation = () => {
      setIsPortrait(window.innerHeight > window.innerWidth);
    };

    const syncFullscreen = () => {
      const doc = document as Document & { webkitFullscreenElement?: Element | null };
      const activeFs = Boolean(document.fullscreenElement || doc.webkitFullscreenElement);
      setIsFullscreen(activeFs);

      if (!activeFs) {
        try {
          (screen.orientation as LockableOrientation | undefined)?.unlock?.();
        } catch {
          // Ignore unlock errors on unsupported browsers
        }
      }
    };

    window.addEventListener('resize', syncOrientation);
    window.addEventListener('orientationchange', syncOrientation);
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);

    return () => {
      window.removeEventListener('resize', syncOrientation);
      window.removeEventListener('orientationchange', syncOrientation);
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
      try {
        (screen.orientation as LockableOrientation | undefined)?.unlock?.();
      } catch {
        // Ignore unmount unlock error
      }
    };
  }, []);

  // Auto-hide controls gently during active playback while keeping paused/blocked states interactive
  const revealControls = useCallback(() => {
    setControlsVisible(true);
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    if (isPlaying && !autoplayBlocked && !hasError) {
      hideTimerRef.current = window.setTimeout(() => {
        setControlsVisible(false);
      }, 2800);
    }
  }, [isPlaying, autoplayBlocked, hasError]);

  useEffect(() => {
    revealControls();
    return () => {
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
    };
  }, [revealControls]);

  // Initial muted autoplay attempt with explicit user fallback if policy blocks playback
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoStart) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    let cancelled = false;
    const attemptPlay = async () => {
      try {
        await video.play();
        if (!cancelled) setAutoplayBlocked(false);
      } catch {
        if (!cancelled) {
          setAutoplayBlocked(true);
          setControlsVisible(true);
        }
      }
    };

    void attemptPlay();
    return () => {
      cancelled = true;
    };
  }, [autoStart, videoRef]);

  const enterFullscreenLandscape = useCallback(async () => {
    const container = containerRef.current as FullscreenContainer | null;
    const video = videoRef.current as VideoWithWebkitFs | null;
    const orientation = screen.orientation as LockableOrientation | undefined;

    if (!container) return;

    try {
      if (container.requestFullscreen) {
        await container.requestFullscreen();
      } else if (container.webkitRequestFullscreen) {
        await container.webkitRequestFullscreen();
      } else if (video?.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }

      if (isTouchEnvironment && orientation?.lock) {
        try {
          await orientation.lock('landscape');
          setOrientationNotice(null);
        } catch {
          setOrientationNotice('Rotate device sideways for full landscape framing.');
        }
      } else if (isTouchEnvironment && window.innerHeight > window.innerWidth) {
        setOrientationNotice('Rotate device sideways for full landscape framing.');
      }
    } catch {
      if (video?.webkitEnterFullscreen) {
        try {
          video.webkitEnterFullscreen();
          return;
        } catch {
          // Fall through to graceful inline notice
        }
      }
      if (isTouchEnvironment) {
        setOrientationNotice('Rotate device horizontally for wide cinema aspect.');
      }
    }

    if (!isPlaying) {
      setAutoplayBlocked(false);
      void play();
    }
  }, [isPlaying, isTouchEnvironment, play, videoRef]);

  const exitFullscreen = useCallback(async () => {
    try {
      const doc = document as Document & { webkitExitFullscreen?: () => Promise<void> | void };
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (doc.webkitExitFullscreen) {
        await doc.webkitExitFullscreen();
      }
    } catch {
      // Ignore exit errors
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (isFullscreen) {
      void exitFullscreen();
    } else {
      void enterFullscreenLandscape();
    }
  }, [isFullscreen, exitFullscreen, enterFullscreenLandscape]);

  const handleManualStart = useCallback(() => {
    setAutoplayBlocked(false);
    void play();
    if (isTouchEnvironment && window.innerHeight > window.innerWidth) {
      void enterFullscreenLandscape();
    }
  }, [play, isTouchEnvironment, enterFullscreenLandscape]);

  // Keyboard shortcuts: Space/K (play/pause), M (mute), F (fullscreen), S/Escape (skip)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isFullscreen) return; // Let browser exit fullscreen first
        e.preventDefault();
        handleSkipSafe();
        return;
      }
      if (e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSkipSafe();
      } else if (e.key === ' ' || e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (autoplayBlocked) handleManualStart();
        else togglePlay();
        revealControls();
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        toggleMute();
        revealControls();
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
        revealControls();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    isFullscreen,
    handleSkipSafe,
    autoplayBlocked,
    handleManualStart,
    togglePlay,
    toggleMute,
    toggleFullscreen,
    revealControls,
  ]);

  // Keep true 16:9 frame un-stretched & un-cropped inside mobile portrait / fullscreen
  const preserveAspectContain = (isTouchEnvironment && isPortrait) || (isFullscreen && isPortrait);

  return (
    <section
      ref={containerRef}
      aria-label="SAKHO115 Cinematic Intro Sequence"
      onMouseMove={revealControls}
      onTouchStart={revealControls}
      onClick={() => {
        revealControls();
      }}
      className="fixed inset-0 w-full h-[100dvh] bg-[#050506] overflow-hidden select-none z-50 flex items-center justify-center"
    >
      {!hasError ? (
        <video
          ref={videoRef}
          autoPlay={autoStart}
          muted={isMuted}
          playsInline
          controls={false}
          disablePictureInPicture
          preload="metadata"
          poster={PART1_ASSETS.introVideo.poster}
          onClick={(e) => {
            e.stopPropagation();
            if (autoplayBlocked) {
              handleManualStart();
            } else {
              togglePlay();
              revealControls();
            }
          }}
          className={`w-full h-full ${
            preserveAspectContain ? 'object-contain' : 'object-cover'
          } object-center transition-all duration-300`}
        >
          <source src={PART1_ASSETS.introVideo.fallbackH264Src} type="video/mp4" />
          <source src={PART1_ASSETS.introVideo.primarySrc} type="video/mp4" />
        </video>
      ) : (
        <div className="relative w-full h-full overflow-hidden flex items-center justify-center">
          <img
            src={PART1_ASSETS.introVideo.poster}
            alt="SAKHO115 Atmospheric Sequence"
            className="w-full h-full object-contain sm:object-cover scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/50"
          />
          <div className="relative z-20 text-center space-y-4 px-6">
            <p className="font-mono text-[11px] tracking-[0.26em] uppercase text-brand-crimson-bright">
              Cinema Stream Fallback
            </p>
            <p className="font-editorial text-2xl sm:text-3xl text-skeleton-ash">
              Proceed directly into Dual Worlds
            </p>
            <button
              type="button"
              onClick={finishOnce}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-crimson text-human-bone-white text-xs font-ui tracking-[0.22em] uppercase hover:bg-brand-crimson-bright transition-colors"
            >
              Continue to World Selection &rarr;
            </button>
          </div>
        </div>
      )}

      {/* Explicit Play Prompt Only When Browser Autoplay Policy Blocks Automatic Start */}
      {autoplayBlocked && !hasError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/55 backdrop-blur-[2px] px-4 text-center space-y-4">
          <button
            type="button"
            onClick={handleManualStart}
            className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-human-sand/60 bg-brand-crimson text-human-bone-white text-xs font-ui tracking-[0.24em] uppercase shadow-[0_12px_36px_rgba(0,0,0,0.65)] hover:bg-brand-crimson-bright transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Play size={14} />
            <span>
              {isTouchEnvironment && isPortrait
                ? 'Watch Fullscreen Intro'
                : 'Begin Cinema Sequence'}
            </span>
          </button>

          {isTouchEnvironment && isPortrait && (
            <p className="font-mono text-[10px] tracking-[0.18em] uppercase text-skeleton-bone/80 max-w-xs">
              Locks to widescreen fullscreen where supported
            </p>
          )}
        </div>
      )}

      {/* Portrait Mobile Orientation Notice (Non-Intrusive, Dismissible) */}
      {isTouchEnvironment && isPortrait && !hasError && controlsVisible && (
        <div className="absolute top-5 left-4 right-4 z-30 flex items-center justify-center pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full border border-skeleton-blood bg-black/80 backdrop-blur-sm text-[10px] font-mono tracking-[0.16em] uppercase text-skeleton-bone">
            <RotateCw size={12} className="text-brand-crimson-bright shrink-0" />
            <span>
              {orientationNotice ?? 'Rotate device or tap Fullscreen for landscape'}
            </span>
          </div>
        </div>
      )}

      {/* Accessible Subtle Auto-Hiding Gothic Transport Controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`fixed bottom-0 inset-x-0 z-30 px-4 sm:px-8 pb-5 pt-10 bg-gradient-to-t from-black/85 via-black/45 to-transparent transition-opacity duration-300 ${
          controlsVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="max-w-5xl mx-auto space-y-2.5">
          {/* Interactive Progress Scrub Track */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tabular-nums text-skeleton-bone/80 min-w-[38px]">
              {formatVideoTime(currentTime)}
            </span>

            <input
              type="range"
              min={0}
              max={Math.max(duration, 1)}
              step={0.1}
              value={currentTime}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Seek intro video timeline"
              className="w-full h-1.5 accent-[#A8282B] cursor-pointer bg-white/20 rounded-full"
            />

            <span className="font-mono text-[10px] tabular-nums text-skeleton-bone/65 min-w-[38px] text-right">
              {formatVideoTime(duration)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => {
                  if (autoplayBlocked) handleManualStart();
                  else togglePlay();
                }}
                aria-label={isPlaying ? 'Pause intro video' : 'Play intro video'}
                className="p-2 rounded-full border border-skeleton-blood bg-black/75 text-skeleton-ash hover:border-brand-crimson-bright hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute intro audio' : 'Mute intro audio'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-skeleton-blood bg-black/75 text-[10px] font-mono uppercase tracking-[0.16em] text-skeleton-bone hover:border-brand-crimson-bright hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
              >
                {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                <span className="hidden sm:inline">{isMuted ? 'Muted' : 'Sound'}</span>
              </button>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen playback'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-skeleton-blood bg-black/75 text-[10px] font-mono uppercase tracking-[0.16em] text-skeleton-bone hover:border-brand-crimson-bright hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
              >
                {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                <span>
                  {isFullscreen
                    ? 'Exit'
                    : isTouchEnvironment && isPortrait
                    ? 'Landscape Fullscreen'
                    : 'Fullscreen'}
                </span>
              </button>

              {isLoading && !autoplayBlocked && (
                <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-skeleton-bone/60">
                  Buffering&hellip;
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleSkipSafe}
              aria-label="Skip intro sequence and proceed to Choose Your World"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-brand-crimson/70 bg-black/75 text-[10px] font-ui tracking-[0.22em] uppercase text-skeleton-ash hover:bg-brand-crimson hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-crimson"
            >
              <span>Skip</span>
              <span>&rsaquo;</span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Progress Thin Line While Controls Auto-Hide */}
      {!controlsVisible && (
        <div
          aria-hidden="true"
          className="fixed bottom-0 left-0 right-0 h-[2px] bg-white/10 pointer-events-none z-20"
        >
          <div
            className="h-full bg-brand-crimson-bright transition-[width] duration-200"
            style={{ width: `${Math.round(progress * 1000) / 10}%` }}
          />
        </div>
      )}
    </section>
  );
};
