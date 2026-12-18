import type { QualityTier } from '@/shared/performance/QualityTierContext';
import { CLOUD_SEED } from './randomSeed';

export { CLOUD_SEED };

export const OBSERVATORY_COLORS = {
  obsidian: '#09090B',
  deepBackground: '#151316',
  boneHighlight: '#D5C5A5',
  dimBone: '#B4A284',
  antiqueGold: '#B08A42',
  darkGold: '#79602E',
  crimson: '#751C30',
  brightCrimson: '#B21F3B',
  signalBlue: '#527DAA',
  fog: '#09090B',
  stars: '#5A677D',
  nebula: '#130B0F',
} as const;

export type ObservatoryState =
  | 'IDLE'
  | 'CROWN_ACTIVATION'
  | 'NEURAL_CASCADE'
  | 'PROJECT_FOCUS';

/** Numerical node roles for shading, crown fit, teeth precision, and skull gaze awakening. */
export const NODE_ROLE = {
  SKULL_VAULT: 0,
  EYE_RIM: 1,
  TEETH: 2,
  CROWN_GOLD: 3,
  CROWN_GEM: 4,
} as const;

export type NodeRole = (typeof NODE_ROLE)[keyof typeof NODE_ROLE];

/** Anatomical region mapping for subtle project focus & crown activation waves. */
export const REGION_ID = {
  GENERAL: 0,
  BLACKWALL: 1,
  TRACE: 2,
  PHANTOM: 3,
  MIRROR: 4,
  CROWN: 5,
} as const;

export type RegionCode = (typeof REGION_ID)[keyof typeof REGION_ID];

export type OrbitTier = 'inner' | 'middle' | 'outer';

export type PlanetTopologyStyle =
  | 'firewall-shell'
  | 'trace-branches'
  | 'phantom-sparse'
  | 'mirror-bilateral'
  | 'xaden-crystalline'
  | 'drishti-oculus'
  | 'nexume-compact'
  | 'harvey-dual'
  | 'nexaverse-ecosystem'
  | 'luvion-seal'
  | 'genesis-bloom'
  | 'red-core';

export interface ProjectPlanetSpec {
  projectId: string;
  label: string;
  orbit: OrbitTier;
  /** Deterministic phase around the orbit ring (radians). */
  initialAngle: number;
  /** Globe radius in world units (scaled down modestly on mobile). */
  radius: number;
  /** Artistic network signature & color emphasis. */
  topology: PlanetTopologyStyle;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  nodeCountDesktop: number;
  nodeCountMobile: number;
  gazeNote: string;
}

export interface OrbitRingSpec {
  tier: OrbitTier;
  label: string;
  radiusDesktop: number;
  radiusMobile: number;
  /** Radians/sec slow deliberate angular velocity. */
  speed: number;
  inclinationX: number;
  inclinationZ: number;
  yOffset: number;
}

export const ORBIT_RINGS: Record<OrbitTier, OrbitRingSpec> = {
  inner: {
    tier: 'inner',
    label: 'Inner Orbit',
    radiusDesktop: 2.30,
    radiusMobile: 1.88,
    speed: 0.088,
    inclinationX: 0.16,
    inclinationZ: 0.08,
    yOffset: 0.08,
  },
  middle: {
    tier: 'middle',
    label: 'Middle Orbit',
    radiusDesktop: 3.05,
    radiusMobile: 2.38,
    speed: 0.062,
    inclinationX: -0.14,
    inclinationZ: 0.12,
    yOffset: 0.02,
  },
  outer: {
    tier: 'outer',
    label: 'Outer Orbit',
    radiusDesktop: 3.82,
    radiusMobile: 2.92,
    speed: 0.044,
    inclinationX: 0.22,
    inclinationZ: -0.10,
    yOffset: -0.06,
  },
};

/** All 12 verified project records mapped deterministically onto collision-free orbital rings. */
export const PROJECT_PLANETS: ProjectPlanetSpec[] = [
  // INNER ORBIT (4 planets positioned clear of frontal skull face on initial load)
  {
    projectId: 'blackwall',
    label: 'BLACKWALL',
    orbit: 'inner',
    initialAngle: 0.92,
    radius: 0.28,
    topology: 'firewall-shell',
    primaryColor: OBSERVATORY_COLORS.brightCrimson,
    secondaryColor: OBSERVATORY_COLORS.boneHighlight,
    accentColor: OBSERVATORY_COLORS.antiqueGold,
    nodeCountDesktop: 1420,
    nodeCountMobile: 520,
    gazeNote: 'Protective outer neural shell & tightly woven inner core',
  },
  {
    projectId: 'trace',
    label: 'TRACE',
    orbit: 'inner',
    initialAngle: 0.92 + Math.PI * 0.5,
    radius: 0.26,
    topology: 'trace-branches',
    primaryColor: OBSERVATORY_COLORS.signalBlue,
    secondaryColor: OBSERVATORY_COLORS.brightCrimson,
    accentColor: OBSERVATORY_COLORS.boneHighlight,
    nodeCountDesktop: 1380,
    nodeCountMobile: 500,
    gazeNote: 'Complex branching forensic tracts & interconnected clusters',
  },
  {
    projectId: 'phantom',
    label: 'PHANTOM',
    orbit: 'inner',
    initialAngle: 0.92 + Math.PI,
    radius: 0.24,
    topology: 'phantom-sparse',
    primaryColor: OBSERVATORY_COLORS.crimson,
    secondaryColor: OBSERVATORY_COLORS.darkGold,
    accentColor: OBSERVATORY_COLORS.brightCrimson,
    nodeCountDesktop: 1040,
    nodeCountMobile: 390,
    gazeNote: 'Concealed irregular outer veil & hidden dense core nucleus',
  },
  {
    projectId: 'mirror',
    label: 'MIRROR',
    orbit: 'inner',
    initialAngle: 0.92 + Math.PI * 1.5,
    radius: 0.26,
    topology: 'mirror-bilateral',
    primaryColor: OBSERVATORY_COLORS.boneHighlight,
    secondaryColor: OBSERVATORY_COLORS.signalBlue,
    accentColor: OBSERVATORY_COLORS.brightCrimson,
    nodeCountDesktop: 1240,
    nodeCountMobile: 460,
    gazeNote: 'Symmetrical bilateral hemispheric matrices & axial bridges',
  },

  // MIDDLE ORBIT (4 planets staggered 45° off inner orbit, spaced 90° apart)
  {
    projectId: 'xaden',
    label: 'XADEN',
    orbit: 'middle',
    initialAngle: 1.05,
    radius: 0.26,
    topology: 'xaden-crystalline',
    primaryColor: OBSERVATORY_COLORS.boneHighlight,
    secondaryColor: OBSERVATORY_COLORS.antiqueGold,
    accentColor: OBSERVATORY_COLORS.signalBlue,
    nodeCountDesktop: 1350,
    nodeCountMobile: 490,
    gazeNote: 'Organized multi-layered crystalline cortical architecture',
  },
  {
    projectId: 'project-drishti',
    label: 'DRISHTI',
    orbit: 'middle',
    initialAngle: 1.05 + Math.PI * 0.5,
    radius: 0.25,
    topology: 'drishti-oculus',
    primaryColor: OBSERVATORY_COLORS.brightCrimson,
    secondaryColor: OBSERVATORY_COLORS.signalBlue,
    accentColor: OBSERVATORY_COLORS.boneHighlight,
    nodeCountDesktop: 1260,
    nodeCountMobile: 470,
    gazeNote: 'Multiple ocular observation hubs wired to central pupil',
  },
  {
    projectId: 'nexume',
    label: 'NEXUME',
    orbit: 'middle',
    initialAngle: 1.05 + Math.PI,
    radius: 0.23,
    topology: 'nexume-compact',
    primaryColor: OBSERVATORY_COLORS.boneHighlight,
    secondaryColor: OBSERVATORY_COLORS.crimson,
    accentColor: OBSERVATORY_COLORS.antiqueGold,
    nodeCountDesktop: 1100,
    nodeCountMobile: 420,
    gazeNote: 'Compact precision-lathed hemispheric manifold',
  },
  {
    projectId: 'project-harvey',
    label: 'PROJECT HARVEY',
    orbit: 'middle',
    initialAngle: 1.05 + Math.PI * 1.5,
    radius: 0.25,
    topology: 'harvey-dual',
    primaryColor: OBSERVATORY_COLORS.antiqueGold,
    secondaryColor: OBSERVATORY_COLORS.crimson,
    accentColor: OBSERVATORY_COLORS.boneHighlight,
    nodeCountDesktop: 1180,
    nodeCountMobile: 440,
    gazeNote: 'Entangled dual-hemisphere verification signal mesh',
  },

  // OUTER ORBIT (4 planets offset cleanly to maximize silhouette spread)
  {
    projectId: 'nexaverse',
    label: 'NEXAVERSE',
    orbit: 'outer',
    initialAngle: 0.72,
    radius: 0.34,
    topology: 'nexaverse-ecosystem',
    primaryColor: OBSERVATORY_COLORS.antiqueGold,
    secondaryColor: OBSERVATORY_COLORS.boneHighlight,
    accentColor: OBSERVATORY_COLORS.signalBlue,
    nodeCountDesktop: 1680,
    nodeCountMobile: 620,
    gazeNote: 'Multi-cluster neural ecosystem inside cosmic boundary lattice',
  },
  {
    projectId: 'luvion-portal',
    label: 'LUVION PORTAL',
    orbit: 'outer',
    initialAngle: 0.72 + Math.PI * 0.5,
    radius: 0.26,
    topology: 'luvion-seal',
    primaryColor: OBSERVATORY_COLORS.antiqueGold,
    secondaryColor: OBSERVATORY_COLORS.boneHighlight,
    accentColor: OBSERVATORY_COLORS.brightCrimson,
    nodeCountDesktop: 1280,
    nodeCountMobile: 480,
    gazeNote: 'Dual interlocking gothic seal rings wrapping verification core',
  },
  {
    projectId: 'genesis',
    label: 'GENESIS',
    orbit: 'outer',
    initialAngle: 0.72 + Math.PI,
    radius: 0.25,
    topology: 'genesis-bloom',
    primaryColor: OBSERVATORY_COLORS.signalBlue,
    secondaryColor: OBSERVATORY_COLORS.boneHighlight,
    accentColor: OBSERVATORY_COLORS.antiqueGold,
    nodeCountDesktop: 1220,
    nodeCountMobile: 450,
    gazeNote: 'Concentric outward-blooming neural strata radiating from seed',
  },
  {
    projectId: 'archive-stubs',
    label: 'PROJECT RED',
    orbit: 'outer',
    initialAngle: 0.72 + Math.PI * 1.5,
    radius: 0.27,
    topology: 'red-core',
    primaryColor: OBSERVATORY_COLORS.brightCrimson,
    secondaryColor: OBSERVATORY_COLORS.crimson,
    accentColor: OBSERVATORY_COLORS.boneHighlight,
    nodeCountDesktop: 1320,
    nodeCountMobile: 490,
    gazeNote: 'Dense crimson nucleus radiating thorny surface conduits',
  },
];

/** Edge visual hierarchy across central skull, crown filigree, and project globes. */
export const EDGE_CLASS = {
  FINE_FILAMENT: 0,
  STRUCTURAL_PATHWAY: 1,
  ACTIVE_CONDUIT: 2,
} as const;

export type EdgeClassCode = (typeof EDGE_CLASS)[keyof typeof EDGE_CLASS];

export interface ObservatoryDensityProfile {
  /** Dense continuous anatomical surface micro-nodes preventing empty cranial patches. */
  skullSurfaceCount: number;
  /** Number of anatomical soma hubs with volumetric inner/outer/satellite clusters. */
  skullHubCount: number;
  /** Number of satellite & volumetric depth nodes spawned around each hub (min/max). */
  nodesPerHub: { min: number; max: number };
  /** Target local neighbor links around surface & hub nodes. */
  localKRange: { min: number; max: number };
  /** Teeth micro-nodes preserving dental rows. */
  teethNodeCount: number;
  /** Long subdivided curved axon tracts sweeping across cranium & jaw contours. */
  pathwayCount: number;
  pointsPerPathway: { min: number; max: number };
  /** Crown filament resolution: circlet, gothic arches/tracery, and ruby gem clusters. */
  crownCircletSamples: number;
  crownArchSamples: number;
  crownGemSamples: number;
  /** Secondary orbital dust/particles per orbit ring. */
  orbitalParticleCount: number;
  starCount: number;
  allowPostprocessing: boolean;
  isMobileLayout: boolean;
}

export function resolveDensityProfile(
  effectiveTier: QualityTier,
  isCompactViewport: boolean
): ObservatoryDensityProfile {
  if (effectiveTier === 'LOW') {
    return {
      skullSurfaceCount: 2400,
      skullHubCount: 300,
      nodesPerHub: { min: 5, max: 8 },
      localKRange: { min: 2, max: 4 },
      teethNodeCount: 210,
      pathwayCount: 75,
      pointsPerPathway: { min: 7, max: 11 },
      crownCircletSamples: 260,
      crownArchSamples: 320,
      crownGemSamples: 80,
      orbitalParticleCount: 45,
      starCount: 950,
      allowPostprocessing: false,
      isMobileLayout: isCompactViewport,
    };
  }
  if (isCompactViewport || effectiveTier === 'MEDIUM' || effectiveTier === 'MOBILE') {
    return {
      skullSurfaceCount: isCompactViewport ? 4800 : 6200,
      skullHubCount: isCompactViewport ? 480 : 580,
      nodesPerHub: isCompactViewport ? { min: 6, max: 10 } : { min: 7, max: 12 },
      localKRange: { min: 3, max: 5 },
      teethNodeCount: isCompactViewport ? 320 : 420,
      pathwayCount: isCompactViewport ? 120 : 165,
      pointsPerPathway: { min: 9, max: 14 },
      crownCircletSamples: isCompactViewport ? 480 : 680,
      crownArchSamples: isCompactViewport ? 560 : 820,
      crownGemSamples: isCompactViewport ? 140 : 210,
      orbitalParticleCount: isCompactViewport ? 72 : 110,
      starCount: isCompactViewport ? 1600 : 2800,
      allowPostprocessing: false,
      isMobileLayout: isCompactViewport,
    };
  }
  // Desktop HIGH — Full Neural Cosmos (18,000–25,000 skull nodes, 35,000–55,000 segments, 2,000–3,500 crown)
  return {
    skullSurfaceCount: 11600,
    skullHubCount: 820,
    nodesPerHub: { min: 8, max: 13 },
    localKRange: { min: 3, max: 6 },
    teethNodeCount: 620,
    pathwayCount: 250,
    pointsPerPathway: { min: 11, max: 17 },
    crownCircletSamples: 1150,
    crownArchSamples: 1360,
    crownGemSamples: 340,
    orbitalParticleCount: 180,
    starCount: 4200,
    allowPostprocessing: true,
    isMobileLayout: false,
  };
}

export const NODE_SIZE_COSMOS = {
  /** Ultra-fine cortical surface pinpoints ensuring continuous skull texture without blobbing. */
  surfaceMicro: { min: 0.0095, max: 0.0175 },
  /** Recessed inner/outer cortical depth layer particles. */
  volumetricDepth: { min: 0.008, max: 0.0145 },
  /** Primary anatomical soma hubs & satellites. */
  hubCluster: { min: 0.014, max: 0.026 },
  ridgeDetail: { min: 0.018, max: 0.034 },
  pathwayDot: { min: 0.010, max: 0.019 },
  teeth: { min: 0.014, max: 0.025 },
  eyeRim: { min: 0.018, max: 0.033 },
  crownGold: { min: 0.012, max: 0.025 },
  crownGem: { min: 0.021, max: 0.038 },
} as const;

export const RENDER_CONFIG = {
  starDistance: { min: 17, max: 50 },
  pointSizeMultiplier: 445,
  pointSizeClamp: { min: 1.15, max: 9.2 },
  fogNear: 12.0,
  fogFar: 30.5,
} as const;

export const CAMERA_CONFIG = {
  /** Three-quarter cosmic vantage framing commanding central crowned skull + all three orbit rings. */
  desktopPosition: [1.85, 2.15, 8.65] as [number, number, number],
  mobilePosition: [0.90, 2.05, 9.35] as [number, number, number],
  target: [0, 0.14, 0] as [number, number, number],
  fov: 39,
  minDistance: 2.6,
  maxDistance: 15.0,
  rotateSpeed: 0.56,
  dampingFactor: 0.06,
} as const;

export const LAYER_ALPHAS = [0.84, 0.66, 0.44] as const;

export const OBSERVATORY_MOOD = {
  drift: {
    scale: 2.35,
    amplitude: 0.0042,
    speed: 0.24,
  },
  signal: {
    speed: 0.52,
    sharpness: 540,
    tailFalloff: 16,
    density: 0.34,
    brightness: 1.85,
    blueRatio: 0.14,
  },
  cascade: {
    seedCount: 5,
    interval: 4.8,
    step: 0.09,
    width: 0.46,
    brightness: 1.65,
  },
  pointer: {
    radius: 0.22,
    brightness: 1.15,
    attraction: 0.010,
  },
  post: {
    bloomIntensity: 0.46,
    bloomThreshold: 0.78,
    bloomRadius: 0.56,
    grain: 0.016,
    vignetteDarkness: 0.52,
  },
  nebula: {
    intensity: 0.12,
    speed: 0.008,
  },
} as const;
