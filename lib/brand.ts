import data from '@/brand/colors.json';

// Colour is defined once, in brand/colors.json. Components only use the role
// names through Tailwind (bg-paper, text-ink, bg-mid, ...).
//
// Fixed roles, the same in both themes:
//   pale    layer one, the interface
//   mid     layer two, the API
//   deep    layer three, the pipeline, and the closing ground of the page
//   coal    text on pale and mid
//   chalk   text on deep
//   haze    secondary text on deep
//
// Themed roles, one value for light and one for dark:
//   paper   the page
//   ink     text on paper (also rules, and the ground of filled buttons)
//   muted   secondary text on paper
//   link    link text on paper, and the mark in the wordmark
export const FIXED_ROLES = ['pale', 'mid', 'deep', 'haze', 'chalk', 'coal'] as const;
export const THEMED_ROLES = ['paper', 'ink', 'muted', 'link'] as const;
export const ROLES = [...FIXED_ROLES, ...THEMED_ROLES] as const;

export type Theme = 'light' | 'dark';

// Hex values, for the few places that cannot read CSS variables (the OG
// image, the manifest, theme-color). The themed ones are the light values.
export const colors = { ...data.fixed, ...data.light };
export const themes: Record<Theme, Record<(typeof THEMED_ROLES)[number], string>> = {
  light: data.light,
  dark: data.dark,
};

// "#0A3A2C" -> "10 58 44", so Tailwind opacity modifiers work on the variable.
const channels = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${n >> 16} ${(n >> 8) & 255} ${n & 255}`;
};

const vars = (values: Record<string, string>) =>
  Object.entries(values)
    .map(([role, hex]) => `--${role}:${channels(hex)}`)
    .join(';');

// CSS for <head>. Light is the default. Dark applies when the visitor's system
// asks for it, unless they picked light with the header switch; the switch
// writes data-theme on <html> (see components/site/ThemeSwitch.tsx).
export function brandCss() {
  const dark = `${vars(data.dark)};color-scheme:dark`;
  return [
    `:root{${vars(data.fixed)};${vars(data.light)};color-scheme:light}`,
    `@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${dark}}}`,
    `:root[data-theme="dark"]{${dark}}`,
  ].join('');
}
