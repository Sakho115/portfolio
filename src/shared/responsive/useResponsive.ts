import { useEffect, useState } from 'react';

export type Breakpoint = 'mobile' | 'tablet' | 'desktop' | 'wide';

function readCoarsePointer(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const coarse = window.matchMedia?.('(pointer: coarse)')?.matches ?? false;
    const anyCoarse = window.matchMedia?.('(any-pointer: coarse)')?.matches ?? false;
    const hasTouch =
      'ontouchstart' in window ||
      (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0);
    return coarse || (anyCoarse && hasTouch && window.innerWidth < 1280);
  } catch {
    return false;
  }
}

export function useResponsive() {
  const [windowWidth, setWindowWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  const [windowHeight, setWindowHeight] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerHeight : 800
  );
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(() => readCoarsePointer());

  useEffect(() => {
    let rafId = 0;
    const syncViewport = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setWindowWidth(window.innerWidth);
        setWindowHeight(window.innerHeight);
        setIsTouchDevice(readCoarsePointer());
      });
    };

    window.addEventListener('resize', syncViewport, { passive: true });
    window.addEventListener('orientationchange', syncViewport, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncViewport);
      window.removeEventListener('orientationchange', syncViewport);
    };
  }, []);

  const isMobile = windowWidth < 768;
  const isTablet = windowWidth >= 768 && windowWidth < 1024;
  const isDesktop = windowWidth >= 1024;
  const isWide = windowWidth >= 1440;

  let breakpoint: Breakpoint = 'desktop';
  if (isMobile) breakpoint = 'mobile';
  else if (isTablet) breakpoint = 'tablet';
  else if (isWide) breakpoint = 'wide';

  return {
    windowWidth,
    windowHeight,
    breakpoint,
    isMobile,
    isTablet,
    isDesktop,
    isWide,
    isTouchDevice,
  };
}
