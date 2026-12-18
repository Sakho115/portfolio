import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Crown,
  ExternalLink,
  RotateCcw,
  X,
} from 'lucide-react';
import { projectsArchive, type SkeletonProject } from '@/parts/part3-skeleton/data/skeletonContent';
import { ProjectDetailModal } from '@/parts/part3-skeleton/components/ProjectDetailModal';
import { useAccessibility } from '@/shared/a11y/AccessibilityContext';
import { cn } from '@/shared/ui/Button';
import { Visualization } from './components/Visualization';
import {
  ORBIT_RINGS,
  PROJECT_PLANETS,
  type ObservatoryState,
  type OrbitTier,
  type ProjectPlanetSpec,
} from './lib/config';

export interface ObservatoryPageProps {
  onReturnToSkeleton: () => void;
}

const ORBIT_ORDER: OrbitTier[] = ['inner', 'middle', 'outer'];

/**
 * Dedicated `/skeleton/observatory` Experience — THE NEURAL COSMOS
 * An interactive neural solar system with a central node-only crowned skull sun
 * surrounded by 12 orbiting project globes. Selecting any globe turns the skull's gaze
 * via quaternion SLERP, ignites eye rims & crown cascade, and presents its editorial dossier.
 */
export const ObservatoryPage: React.FC<ObservatoryPageProps> = ({
  onReturnToSkeleton,
}) => {
  const { prefersReducedMotion } = useAccessibility();

  const [stateMode, setStateMode] = useState<ObservatoryState>('IDLE');
  const [selectedPlanetId, setSelectedPlanetId] = useState<string | null>(null);
  const [hoveredPlanetId, setHoveredPlanetId] = useState<string | null>(null);
  const [cascadeTriggerNonce, setCascadeTriggerNonce] = useState(0);
  const [fullModalProject, setFullModalProject] = useState<SkeletonProject | null>(null);

  const projectsById = useMemo(() => {
    const map: Record<string, SkeletonProject> = {};
    projectsArchive.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, []);

  const planetsByOrbit = useMemo(() => {
    const grouped: Record<OrbitTier, ProjectPlanetSpec[]> = {
      inner: [],
      middle: [],
      outer: [],
    };
    PROJECT_PLANETS.forEach((planet) => {
      grouped[planet.orbit].push(planet);
    });
    return grouped;
  }, []);

  const selectedPlanetSpec = useMemo(
    () => PROJECT_PLANETS.find((p) => p.projectId === selectedPlanetId) ?? null,
    [selectedPlanetId]
  );

  const selectedProjectData = selectedPlanetId
    ? projectsById[selectedPlanetId] ?? null
    : null;

  const handleSelectPlanet = useCallback((projectId: string) => {
    setSelectedPlanetId((prev) => {
      if (prev === projectId) {
        setStateMode('IDLE');
        return null;
      }
      setStateMode('PROJECT_FOCUS');
      setCascadeTriggerNonce((n) => n + 1);
      return projectId;
    });
  }, []);

  const handleClearSelection = useCallback(() => {
    setSelectedPlanetId(null);
    setStateMode('IDLE');
  }, []);

  const handleCrownActivation = () => {
    setSelectedPlanetId(null);
    setStateMode((prev) => (prev === 'CROWN_ACTIVATION' ? 'IDLE' : 'CROWN_ACTIVATION'));
    setCascadeTriggerNonce((n) => n + 1);
  };

  const handleTriggerCascade = () => {
    if (stateMode === 'IDLE') {
      setStateMode('NEURAL_CASCADE');
    }
    setCascadeTriggerNonce((n) => n + 1);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (fullModalProject) {
          setFullModalProject(null);
        } else if (selectedPlanetId) {
          handleClearSelection();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullModalProject, selectedPlanetId, handleClearSelection]);

  return (
    <div className="min-h-[100dvh] bg-[#09090B] text-[#D5C5A5] flex flex-col selection:bg-[#751C30]/40 selection:text-white">
      {/* Slim Editorial Observatory Header */}
      <header className="sticky top-0 z-30 h-16 border-b border-[#751C30]/40 bg-[#09090B]/92 backdrop-blur-sm px-2.5 sm:px-6 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1 overflow-hidden">
          <button
            type="button"
            onClick={onReturnToSkeleton}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-full border border-[#751C30]/60 text-[10px] sm:text-[11px] font-ui uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#D5C5A5] hover:border-[#B21F3B] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B21F3B] shrink-0"
          >
            <ArrowLeft size={13} />
            <span className="hidden sm:inline">Skeleton World</span>
            <span className="sm:hidden">Back</span>
          </button>

          <span aria-hidden="true" className="hidden sm:inline-block h-4 w-px bg-[#751C30]/50 shrink-0" />

          <div className="min-w-0 flex-1 overflow-hidden">
            <p className="hidden sm:block font-mono text-[10px] tracking-[0.24em] uppercase text-[#B08A42] truncate">
              SAKHO115 &middot; Solar System Observatory
            </p>
            <h1 className="font-editorial text-[11px] sm:text-lg font-semibold tracking-[0.04em] text-[#E6E1D6] truncate">
              <span className="hidden sm:inline">THE NEURAL COSMOS</span>
              <span className="sm:hidden">COSMOS</span>
            </h1>
          </div>
        </div>

        {/* Interactive Neural State Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCrownActivation}
            aria-pressed={stateMode === 'CROWN_ACTIVATION'}
            className={cn(
              'inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full border text-[10px] font-mono uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08A42]',
              stateMode === 'CROWN_ACTIVATION'
                ? 'bg-[#B08A42]/25 border-[#B08A42] text-[#F5E7CA]'
                : 'border-[#79602E]/60 bg-[#151316] text-[#D5C5A5] hover:border-[#B08A42]'
            )}
          >
            <Crown size={12} className="text-[#B08A42] shrink-0" />
            <span className="hidden md:inline">Crown Cascade</span>
            <span className="md:hidden">Crown</span>
          </button>

          <button
            type="button"
            onClick={handleTriggerCascade}
            disabled={prefersReducedMotion}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full border border-[#751C30]/75 bg-[#151316] text-[10px] font-mono uppercase tracking-[0.16em] text-[#E6E1D6] hover:border-[#B21F3B] hover:bg-[#751C30]/25 transition-colors disabled:opacity-45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B21F3B]"
          >
            <Activity size={12} className="text-[#B21F3B] shrink-0" />
            <span className="hidden sm:inline">Pulse</span>
            <span className="sm:hidden">Pulse</span>
          </button>

          {(selectedPlanetId || stateMode !== 'IDLE') && (
            <button
              type="button"
              onClick={handleClearSelection}
              aria-label="Reset gaze and return cosmos to idle"
              className="p-2 rounded-full border border-[#751C30]/50 text-[#D5C5A5]/80 hover:text-white hover:border-[#B21F3B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B21F3B]"
            >
              <RotateCcw size={12} />
            </button>
          )}
        </div>
      </header>

      {/* Main Split Stage: Full-Field Neural Solar System + Editorial Dossier Rail */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12">
        {/* 3D Observatory Canvas */}
        <section
          aria-label="Interactive Neural Cosmos 3D Viewport"
          className="lg:col-span-8 xl:col-span-9 relative h-[56dvh] min-h-[350px] lg:h-[calc(100dvh-4rem)] bg-[#09090B]"
        >
          <Visualization
            stateMode={stateMode}
            selectedPlanetId={selectedPlanetId}
            hoveredPlanetId={hoveredPlanetId}
            cascadeTriggerNonce={cascadeTriggerNonce}
            onSelectPlanet={handleSelectPlanet}
            onHoverPlanet={setHoveredPlanetId}
          />

          {/* Subtle Bottom State Telemetry & Selection Indicator */}
          <div className="pointer-events-none absolute bottom-3 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-[#D5C5A5]/68">
            <span className="inline-flex items-center gap-2">
              <span
                className={cn(
                  'w-1.5 h-1.5 rounded-full',
                  selectedPlanetSpec
                    ? 'bg-[#B21F3B]'
                    : stateMode === 'CROWN_ACTIVATION'
                    ? 'bg-[#B08A42]'
                    : 'bg-[#527DAA]'
                )}
              />
              <span>
                {selectedPlanetSpec
                  ? `Gaze Locked · ${selectedPlanetSpec.label}`
                  : `Cosmos · ${stateMode.replace('_', ' ')}`}
              </span>
            </span>
            <span className="hidden sm:inline text-[#D5C5A5]/50">
              Select any orbiting world to summon gaze · Drag to orbit · Scroll to zoom
            </span>
          </div>
        </section>

        {/* Right / Bottom Editorial Project Dossier & Accessible Orbital Selector */}
        <aside
          aria-label="Orbital Project Registry and Dossier"
          className="lg:col-span-4 xl:col-span-3 border-t lg:border-t-0 lg:border-l border-[#751C30]/40 bg-[#0D0B0E] p-5 sm:p-6 flex flex-col justify-between gap-6 lg:max-h-[calc(100dvh-4rem)] lg:overflow-y-auto"
        >
          {selectedProjectData && selectedPlanetSpec ? (
            /* Refined Editorial Project Dossier View */
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3 border-b border-[#751C30]/40 pb-4">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#B21F3B]">
                    {selectedProjectData.code} &middot; {ORBIT_RINGS[selectedPlanetSpec.orbit].label}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#E6E1D6] leading-tight mt-1">
                    {selectedProjectData.name}
                  </h2>
                  <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#B08A42] mt-1">
                    {selectedProjectData.category}
                    {selectedProjectData.status ? ` · ${selectedProjectData.status}` : ''}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClearSelection}
                  aria-label="Close project dossier and resume orbit"
                  className="p-2 rounded-full border border-[#751C30]/60 text-[#D5C5A5] hover:border-[#B21F3B] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B21F3B] shrink-0"
                >
                  <X size={15} />
                </button>
              </div>

              <p className="font-editorial italic text-base text-[#B08A42]/90 border-l-2 border-[#751C30] pl-3">
                {selectedPlanetSpec.gazeNote}
              </p>

              <p className="font-editorial text-base sm:text-lg text-[#E6E1D6]/90 leading-relaxed">
                {selectedProjectData.shortDescription}
              </p>

              {selectedProjectData.overview && (
                <p className="font-ui text-xs sm:text-sm text-[#D5C5A5]/75 leading-relaxed">
                  {selectedProjectData.overview}
                </p>
              )}

              {selectedProjectData.currentStatusNotes && (
                <div className="pt-2 border-t border-[#751C30]/30 space-y-1">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#B08A42]">
                    Status Note
                  </p>
                  <p className="font-ui text-xs text-[#D5C5A5]/72 leading-relaxed">
                    {selectedProjectData.currentStatusNotes}
                  </p>
                </div>
              )}

              {selectedProjectData.technologies.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-[#751C30]/30">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#D5C5A5]/65">
                    Technologies
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProjectData.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full border border-[#79602E]/45 bg-[#151316] font-mono text-[9.5px] text-[#D5C5A5]/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-3 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setFullModalProject(selectedProjectData)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#B21F3B] bg-[#751C30]/30 text-[11px] font-ui uppercase tracking-[0.18em] text-white hover:bg-[#B21F3B] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B21F3B]"
                >
                  <span>Full Archive Sheet</span>
                  <ArrowUpRight size={14} />
                </button>

                {selectedProjectData.githubUrl && (
                  <a
                    href={selectedProjectData.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#79602E]/70 text-[11px] font-mono uppercase tracking-[0.16em] text-[#E6E1D6] hover:border-[#B08A42] transition-colors"
                  >
                    <span>GitHub</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          ) : (
            /* Editorial Overview & Keyboard-Accessible Orbital System Index */
            <div className="space-y-5">
              <div className="space-y-2 border-b border-[#751C30]/35 pb-4">
                <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-[#B21F3B]">
                  12 Orbiting Neural Worlds
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#E6E1D6] leading-tight">
                  Solar System Index
                </h2>
                <p className="font-editorial text-sm sm:text-base text-[#D5C5A5]/78 leading-relaxed">
                  Click any orbiting sphere or choose a project below. The central neural skull turns
                  its gaze toward the selected globe and routes signals from the crown through its
                  pathways.
                </p>
              </div>
            </div>
          )}

          {/* Persistent Orbit-Grouped Keyboard & Touch Selector List */}
          <div className="space-y-4">
            {ORBIT_ORDER.map((tier) => (
              <div key={tier} className="space-y-1.5">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#B08A42]/80">
                  {ORBIT_RINGS[tier].label}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {planetsByOrbit[tier].map((planet) => {
                    const selected = selectedPlanetId === planet.projectId;
                    return (
                      <button
                        key={planet.projectId}
                        type="button"
                        onClick={() => handleSelectPlanet(planet.projectId)}
                        onMouseEnter={() => setHoveredPlanetId(planet.projectId)}
                        onMouseLeave={() => setHoveredPlanetId(null)}
                        aria-pressed={selected}
                        className={cn(
                          'text-left px-2.5 py-2 rounded-sm border text-[10px] font-mono tracking-[0.12em] uppercase transition-colors truncate focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B21F3B]',
                          selected
                            ? 'border-[#B21F3B] bg-[#751C30]/28 text-white'
                            : 'border-[#751C30]/30 bg-[#151316]/80 text-[#D5C5A5]/80 hover:border-[#B08A42]/65 hover:text-white'
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle"
                          style={{ backgroundColor: planet.primaryColor }}
                        />
                        {planet.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#751C30]/35 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[#D5C5A5]/55">
            <span>Neural Cosmos &middot; SAKHO115</span>
            <button
              type="button"
              onClick={onReturnToSkeleton}
              className="text-[#B08A42] hover:text-white transition-colors"
            >
              Return &rarr;
            </button>
          </div>
        </aside>
      </main>

      <ProjectDetailModal
        project={fullModalProject}
        onClose={() => setFullModalProject(null)}
      />
    </div>
  );
};

export default ObservatoryPage;
