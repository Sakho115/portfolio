/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./design-system/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        human: {
          'bone-white': '#F9F4E9',
          'parchment': '#E8DBC7',
          'sand': '#D4B79F',
          'taupe': '#8B6B57',
          'crimson': '#7A1E20',
          'ink': '#1A1A1A',
        },
        skeleton: {
          'void': '#0B0B0B',
          'night': '#1A0F0F',
          'blood': '#2B1113',
          'crimson': '#7A1E20',
          'bone': '#C9B6A4',
          'ash': '#E6E1D6',
        },
        brand: {
          crimson: '#7A1E20',
          'crimson-bright': '#A8282B',
          burgundy: '#4A1217',
          blood: '#2B1113',
          'blue-flame': '#38BDF8',
        },
      },
      fontFamily: {
        logo: ['"Instrument Serif"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        signature: ['"Pinyon Script"', 'cursive'],
        ui: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'human-card': '0 12px 32px rgba(26, 26, 26, 0.08)',
        'skeleton-card': '0 18px 48px rgba(0, 0, 0, 0.55)',
        'crimson-glow': '0 0 24px rgba(122, 30, 32, 0.42)',
        'blood-glow': '0 0 34px rgba(43, 17, 19, 0.65)',
      },
      transitionTimingFunction: {
        'cinematic': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      transitionDuration: {
        'world': '600ms',
      },
    },
  },
  plugins: [],
}
