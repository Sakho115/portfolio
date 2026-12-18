import React from 'react';
import { AccessibilityProvider } from './shared/a11y/AccessibilityContext';
import { QualityTierProvider } from './shared/performance/QualityTierContext';
import { WorldModeControllerProvider } from './shared/world/WorldModeController';
import { TransitionEngineProvider } from './shared/transitions/TransitionEngine';
import { IntroControllerProvider } from './shared/intro/IntroController';
import { SeoManager } from './shared/seo/SeoManager';
import { CustomCursor } from './shared/cursor/CustomCursor';
import { EntranceSection } from './parts/part1-entrance';

/**
 * SAKHO115 Portfolio — Skeleton, Blood & Roses
 * Unified Provider Architecture: Accessibility -> QualityTier -> World -> TransitionEngine -> Intro -> SEO
 */
export const App: React.FC = () => {
  return (
    <AccessibilityProvider>
      <QualityTierProvider>
        <WorldModeControllerProvider initialMode="human">
          <TransitionEngineProvider>
            <IntroControllerProvider>
              <SeoManager />
              <div className="relative min-h-[100dvh] selection:bg-brand-crimson/30 selection:text-brand-crimson">
                <CustomCursor />
                <EntranceSection />
              </div>
            </IntroControllerProvider>
          </TransitionEngineProvider>
        </WorldModeControllerProvider>
      </QualityTierProvider>
    </AccessibilityProvider>
  );
};

export default App;
