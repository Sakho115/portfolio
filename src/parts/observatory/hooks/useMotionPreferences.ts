import { useEffect, useState } from 'react';

export interface MotionPreferences {
  reducedMotion: boolean;
  visible: boolean;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Preserved from reference engine: suspends GPU rendering when container scrolls off-screen
 * or tab becomes inactive, and zeroes drift/cascades under prefers-reduced-motion.
 */
export function useMotionPreferences(
  container: React.RefObject<HTMLElement | null>
): MotionPreferences {
  const [reducedMotion, setReducedMotion] = useState(prefersReducedMotion);
  const [onScreen, setOnScreen] = useState(true);
  const [tabActive, setTabActive] = useState(
    () => typeof document === 'undefined' || !document.hidden
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);

    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onVisibilityChange = () => setTabActive(!document.hidden);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  useEffect(() => {
    const element = container.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [container]);

  return { reducedMotion, visible: onScreen && tabActive };
}
