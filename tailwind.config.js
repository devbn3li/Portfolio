// Colours are roles backed by CSS variables. The values live in
// brand/colors.json and are written into <head> by app/layout.tsx (see
// lib/brand.ts), so no hex value appears in a component or in this file.
const ROLES = [
  // fixed
  'pale',
  'mid',
  'deep',
  'haze',
  'chalk',
  'coal',
  // themed (light and dark)
  'paper',
  'ink',
  'muted',
  'link',
];

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  // hover: styles only where there is a pointer that can hover. On a touch
  // screen they would stay on the last thing tapped.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    // Replaces (not extends) the default palette so only the roles exist.
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      ...Object.fromEntries(
        ROLES.map((role) => [role, `rgb(var(--${role}) / <alpha-value>)`])
      ),
    },
    fontFamily: {
      sans: ['var(--font-mona)', 'system-ui', 'sans-serif'],
    },
    // Three weights: copy, emphasis, display.
    fontWeight: {
      normal: '400',
      semibold: '600',
      extrabold: '800',
    },
  },
  plugins: [],
};
