/**
 * SAKHO115 Design Tokens
 * Identity: Skeleton, Blood & Roses
 */

export const colors = {
  human: {
    boneWhite: '#F9F4E9',
    parchment: '#E8DBC7',
    sand: '#D4B79F',
    taupe: '#8B6B57',
    crimson: '#7A1E20',
    ink: '#1A1A1A',
  },
  skeleton: {
    void: '#0B0B0B',
    night: '#1A0F0F',
    blood: '#2B1113',
    crimson: '#7A1E20',
    bone: '#C9B6A4',
    ash: '#E6E1D6',
  },
  shared: {
    crimson: '#7A1E20',
    crimsonBright: '#A8282B',
    burgundy: '#4A1217',
    crimsonGlow: 'rgba(122, 30, 32, 0.35)',
    bloodDeep: '#2B1113',
    blueFlame: '#38BDF8',
    blueFlameGlow: 'rgba(56, 189, 248, 0.42)',
  },
} as const;

export const typography = {
  fonts: {
    logo: '"Instrument Serif", "Cormorant Garamond", Georgia, serif',
    editorial: '"Cormorant Garamond", Georgia, serif',
    signature: '"Pinyon Script", cursive',
    ui: '"Space Grotesk", system-ui, sans-serif',
    mono: '"JetBrains Mono", ui-monospace, monospace',
  },
  sizes: {
    logo: { fontSize: 'clamp(4.25rem, 11vw, 8.75rem)', lineHeight: '0.88', letterSpacing: '-0.02em' },
    h1: { fontSize: 'clamp(2.25rem, 5vw, 3.75rem)', lineHeight: '1.08', letterSpacing: '0.02em' },
    h2: { fontSize: 'clamp(1.65rem, 3vw, 2.35rem)', lineHeight: '1.15', letterSpacing: '0.01em' },
    h3: { fontSize: 'clamp(1.15rem, 2vw, 1.45rem)', lineHeight: '1.3' },
    bodyLg: { fontSize: '1.125rem', lineHeight: '1.65' },
    body: { fontSize: '1rem', lineHeight: '1.6' },
    uiControl: { fontSize: '0.75rem', lineHeight: '1.2', letterSpacing: '0.22em' },
    mono: { fontSize: '0.7rem', lineHeight: '1.4', letterSpacing: '0.12em' },
  },
} as const;

export const spacing = {
  micro: '4px',
  sm: '8px',
  base: '16px',
  md: '24px',
  lg: '32px',
  xl: '48px',
  xxl: '64px',
} as const;

export const borderRadius = {
  sm: '6px',
  md: '12px',
  lg: '16px',
  full: '9999px',
} as const;

export const motion = {
  duration: {
    fast: '240ms',
    standard: '450ms',
    cinematic: '700ms',
    worldSwitch: '600ms',
  },
  easing: {
    cinematic: 'cubic-bezier(0.22, 1, 0.36, 1)',
    smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const;

export type WorldMode = 'human' | 'skeleton';
