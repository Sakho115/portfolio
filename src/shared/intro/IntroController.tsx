import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useTransitionEngine } from '../transitions/TransitionEngine';
import { useWorldModeController, WorldMode } from '../world/WorldModeController';

export type Part1Stage =
  | 'landing'
  | 'video'
  | 'world-selection'
  | 'world-active'
  | 'story'
  | 'observatory';

interface IntroControllerContextType {
  stage: Part1Stage;
  isPlaying: boolean;
  hasWatched: boolean;
  startIntro: () => void;
  watchIntro: () => void;
  completeIntro: () => void;
  skipIntro: () => void;
  replayIntro: () => void;
  returnToLanding: () => void;
  enterWorld: (world: WorldMode) => void;
  backToWorldSelection: () => void;
  openStory: () => void;
  exitStoryToWorld: (targetWorld?: WorldMode) => void;
  openObservatory: () => void;
  exitObservatoryToSkeleton: () => void;
}

const IntroControllerContext = createContext<IntroControllerContextType | undefined>(undefined);

const INTRO_WATCHED_KEY = 'sakho115_intro_watched';

interface ResolvedRoute {
  stage: Part1Stage;
  worldMode: WorldMode;
  selectTarget?: WorldMode;
  focusAnchorId?: string;
}

function normalizeRoutePath(raw: string): string {
  const cleaned = raw.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

/**
 * Resolves both clean production browser paths (/human, /skeleton, /story, /skeleton/observatory, /contact)
 * and legacy bookmark hashes (#/world/human, #/world/skeleton, #/choose-world, #/story) uniformly.
 */
function resolveCurrentLocation(): ResolvedRoute {
  if (typeof window === 'undefined') {
    return { stage: 'landing', worldMode: 'human' };
  }

  const pathname = normalizeRoutePath(window.location.pathname);
  const hash = window.location.hash;

  if (pathname === '/skeleton/observatory' || hash === '#/skeleton/observatory') {
    return { stage: 'observatory', worldMode: 'skeleton' };
  }
  if (pathname === '/story' || hash === '#/story') {
    return { stage: 'story', worldMode: 'human' };
  }
  if (pathname === '/contact' || hash === '#/contact') {
    return {
      stage: 'world-active',
      worldMode: 'human',
      selectTarget: 'human',
      focusAnchorId: 'human-correspondence',
    };
  }
  if (
    pathname === '/skeleton' ||
    pathname === '/world/skeleton' ||
    hash === '#/world/skeleton' ||
    hash === '#/skeleton'
  ) {
    return { stage: 'world-active', worldMode: 'skeleton', selectTarget: 'skeleton' };
  }
  if (
    pathname === '/human' ||
    pathname === '/world/human' ||
    hash === '#/world/human' ||
    hash === '#/human'
  ) {
    return { stage: 'world-active', worldMode: 'human', selectTarget: 'human' };
  }
  if (pathname === '/choose-world' || hash === '#/choose-world') {
    return { stage: 'world-selection', worldMode: 'skeleton' };
  }
  if (pathname === '/intro' || hash === '#/intro') {
    return { stage: 'video', worldMode: 'skeleton' };
  }

  return { stage: 'landing', worldMode: 'human' };
}

function navigateCleanUrl(targetPath: string): void {
  if (typeof window === 'undefined') return;
  const normalized = normalizeRoutePath(targetPath);
  if (window.location.pathname !== normalized || window.location.hash !== '') {
    window.history.pushState(null, '', normalized);
  }
}

export const IntroControllerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialRoute = useMemo(resolveCurrentLocation, []);
  const [stage, setStage] = useState<Part1Stage>(initialRoute.stage);
  const [hasWatched, setHasWatched] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem(INTRO_WATCHED_KEY) === 'true';
  });

  const { triggerTransition } = useTransitionEngine();
  const { selectWorld, setMode } = useWorldModeController();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const applyRoute = (route: ResolvedRoute) => {
      if (route.selectTarget) {
        selectWorld(route.selectTarget);
      } else {
        setMode(route.worldMode);
      }
      setStage(route.stage);

      if (route.focusAnchorId) {
        window.setTimeout(() => {
          document.getElementById(route.focusAnchorId!)?.scrollIntoView({ behavior: 'smooth' });
        }, 280);
      }
    };

    applyRoute(resolveCurrentLocation());

    const syncUrl = () => {
      applyRoute(resolveCurrentLocation());
    };

    window.addEventListener('hashchange', syncUrl);
    window.addEventListener('popstate', syncUrl);
    return () => {
      window.removeEventListener('hashchange', syncUrl);
      window.removeEventListener('popstate', syncUrl);
    };
  }, [selectWorld, setMode]);

  const markWatched = useCallback(() => {
    setHasWatched(true);
    sessionStorage.setItem(INTRO_WATCHED_KEY, 'true');
  }, []);

  const startIntro = useCallback(() => {
    triggerTransition('enter-video', {
      onMidpoint: () => {
        setStage('video');
        navigateCleanUrl('/intro');
      },
    });
  }, [triggerTransition]);

  const completeIntro = useCallback(() => {
    markWatched();
    triggerTransition('enter-skeleton', {
      onMidpoint: () => {
        setMode('skeleton');
        setStage('world-selection');
        navigateCleanUrl('/choose-world');
      },
    });
  }, [markWatched, setMode, triggerTransition]);

  const skipIntro = useCallback(() => {
    markWatched();
    triggerTransition('enter-skeleton', {
      onMidpoint: () => {
        setMode('skeleton');
        setStage('world-selection');
        navigateCleanUrl('/choose-world');
      },
    });
  }, [markWatched, setMode, triggerTransition]);

  const replayIntro = useCallback(() => {
    setStage('video');
    navigateCleanUrl('/intro');
  }, []);

  const returnToLanding = useCallback(() => {
    triggerTransition('enter-human', {
      onMidpoint: () => {
        setMode('human');
        setStage('landing');
        navigateCleanUrl('/');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      },
    });
  }, [setMode, triggerTransition]);

  const enterWorld = useCallback(
    (world: WorldMode) => {
      triggerTransition(world === 'human' ? 'enter-human' : 'enter-skeleton', {
        onMidpoint: () => {
          selectWorld(world);
          setStage('world-active');
          navigateCleanUrl(`/${world}`);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        },
      });
    },
    [selectWorld, triggerTransition]
  );

  const backToWorldSelection = useCallback(() => {
    triggerTransition('enter-skeleton', {
      onMidpoint: () => {
        setMode('skeleton');
        setStage('world-selection');
        navigateCleanUrl('/choose-world');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      },
    });
  }, [setMode, triggerTransition]);

  const openStory = useCallback(() => {
    triggerTransition('enter-human', {
      onMidpoint: () => {
        setMode('human');
        setStage('story');
        navigateCleanUrl('/story');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      },
    });
  }, [setMode, triggerTransition]);

  const exitStoryToWorld = useCallback(
    (targetWorld: WorldMode = 'human') => {
      const preset = targetWorld === 'skeleton' ? 'enter-skeleton' : 'enter-human';
      triggerTransition(preset, {
        onMidpoint: () => {
          selectWorld(targetWorld);
          setStage('world-active');
          navigateCleanUrl(`/${targetWorld}`);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        },
      });
    },
    [selectWorld, triggerTransition]
  );

  const openObservatory = useCallback(() => {
    triggerTransition('enter-skeleton', {
      onMidpoint: () => {
        setMode('skeleton');
        setStage('observatory');
        navigateCleanUrl('/skeleton/observatory');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      },
    });
  }, [setMode, triggerTransition]);

  const exitObservatoryToSkeleton = useCallback(() => {
    triggerTransition('enter-skeleton', {
      onMidpoint: () => {
        selectWorld('skeleton');
        setStage('world-active');
        navigateCleanUrl('/skeleton');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      },
    });
  }, [selectWorld, triggerTransition]);

  const value = useMemo(
    () => ({
      stage,
      isPlaying: stage === 'video',
      hasWatched,
      startIntro,
      watchIntro: startIntro,
      completeIntro,
      skipIntro,
      replayIntro,
      returnToLanding,
      enterWorld,
      backToWorldSelection,
      openStory,
      exitStoryToWorld,
      openObservatory,
      exitObservatoryToSkeleton,
    }),
    [
      stage,
      hasWatched,
      startIntro,
      completeIntro,
      skipIntro,
      replayIntro,
      returnToLanding,
      enterWorld,
      backToWorldSelection,
      openStory,
      exitStoryToWorld,
      openObservatory,
      exitObservatoryToSkeleton,
    ]
  );

  return <IntroControllerContext.Provider value={value}>{children}</IntroControllerContext.Provider>;
};

export const useIntroController = (): IntroControllerContextType => {
  const ctx = useContext(IntroControllerContext);
  if (!ctx) {
    throw new Error('useIntroController must be used within an IntroControllerProvider');
  }
  return ctx;
};
