import React, { Suspense } from 'react';
import { useIntroController } from '@/shared/intro/IntroController';
import { useWorldModeController } from '@/shared/world/WorldModeController';
import { useExperienceStore } from '@/shared/state/experienceStore';
import { FallingPetals } from '@/shared/atmosphere/FallingPetals';
import { DualWorldCompositor } from '@/shared/transitions/DualWorldCompositor';
import { EntranceLanding } from './EntranceLanding';
import { IntroVideo } from './IntroVideo';
import { WorldSelection } from './WorldSelection';

const HumanWorldLayout = React.lazy(() => import('@/parts/part2-human/HumanWorldLayout'));
const SkeletonWorldLayout = React.lazy(() => import('@/parts/part3-skeleton/SkeletonWorldLayout'));
const StoryPage = React.lazy(() => import('@/parts/story/StoryPage'));
const ObservatoryPage = React.lazy(() => import('@/parts/observatory/ObservatoryPage'));

const WorldLoadingFallback: React.FC<{ isSkeleton: boolean }> = ({ isSkeleton }) => (
  <div
    className={`min-h-[100dvh] w-full flex items-center justify-center font-ui text-xs tracking-[0.26em] uppercase ${
      isSkeleton ? 'bg-skeleton-void text-skeleton-bone' : 'bg-human-bone-white text-human-taupe'
    }`}
  >
    Entering Realm&hellip;
  </div>
);

/**
 * EntranceSection orchestrates Part 1 -> Choose Your World -> DualWorldCompositor
 * with one persistent centralized FallingPetals / Ember / Ash canvas bridging all worlds.
 */
export const EntranceSection: React.FC = () => {
  const {
    stage,
    startIntro,
    completeIntro,
    skipIntro,
    replayIntro,
    returnToLanding,
    enterWorld,
    backToWorldSelection,
    exitStoryToWorld,
    exitObservatoryToSkeleton,
  } = useIntroController();

  const { mode } = useWorldModeController();
  const transitionActive = useExperienceStore((s) => s.transitionActive);
  const transitionVisualStyle = useExperienceStore((s) => s.transitionVisualStyle);
  const sourceWorld = useExperienceStore((s) => s.sourceWorld);
  const targetWorld = useExperienceStore((s) => s.targetWorld);

  const isDualCompositorActive =
    stage === 'world-active' &&
    transitionActive &&
    (transitionVisualStyle === 'burn' || transitionVisualStyle === 'ash-dissolve') &&
    sourceWorld !== null &&
    targetWorld !== null;

  const atmosphereMode =
    stage === 'landing' || (stage === 'world-active' && mode === 'human')
      ? 'human-petals'
      : 'skeleton-petals-ash';

  const renderMainStage = () => {
    if (stage === 'video') {
      return <IntroVideo onComplete={completeIntro} onSkip={skipIntro} autoStart />;
    }

    if (stage === 'world-selection') {
      return (
        <WorldSelection
          onSelectWorld={enterWorld}
          onReplayIntro={replayIntro}
          onReturnToLanding={returnToLanding}
        />
      );
    }

    if (stage === 'story') {
      return (
        <Suspense fallback={<WorldLoadingFallback isSkeleton={false} />}>
          <StoryPage
            onBackToHumanWorld={() => exitStoryToWorld('human')}
            onEnterSkeletonWorld={() => exitStoryToWorld('skeleton')}
          />
        </Suspense>
      );
    }

    if (stage === 'observatory') {
      return (
        <Suspense fallback={<WorldLoadingFallback isSkeleton />}>
          <ObservatoryPage onReturnToSkeleton={exitObservatoryToSkeleton} />
        </Suspense>
      );
    }

    if (stage === 'world-active') {
      if (isDualCompositorActive) {
        const SourceComp =
          sourceWorld === 'skeleton' ? (
            <SkeletonWorldLayout onBackToWorlds={backToWorldSelection} isSnapshot />
          ) : (
            <HumanWorldLayout onBackToWorlds={backToWorldSelection} isSnapshot />
          );

        const TargetComp =
          targetWorld === 'skeleton' ? (
            <SkeletonWorldLayout onBackToWorlds={backToWorldSelection} />
          ) : (
            <HumanWorldLayout onBackToWorlds={backToWorldSelection} />
          );

        return (
          <Suspense fallback={<WorldLoadingFallback isSkeleton={targetWorld === 'skeleton'} />}>
            <DualWorldCompositor sourceLayer={SourceComp} targetLayer={TargetComp} />
          </Suspense>
        );
      }

      return (
        <Suspense fallback={<WorldLoadingFallback isSkeleton={mode === 'skeleton'} />}>
          {mode === 'skeleton' ? (
            <SkeletonWorldLayout onBackToWorlds={backToWorldSelection} />
          ) : (
            <HumanWorldLayout onBackToWorlds={backToWorldSelection} />
          )}
        </Suspense>
      );
    }

    return <EntranceLanding onEnterWorld={startIntro} onSkipIntro={skipIntro} />;
  };

  return (
    <>
      {renderMainStage()}
      {stage !== 'video' && stage !== 'story' && stage !== 'observatory' && (
        <FallingPetals mode={atmosphereMode} />
      )}
    </>
  );
};

export default EntranceSection;
