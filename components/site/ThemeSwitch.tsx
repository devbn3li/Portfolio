'use client';

// Light or dark. With nothing chosen the page follows the visitor's system
// (see brandCss in lib/brand.ts). A press flips whatever is showing and
// remembers it; the inline script in app/layout.tsx re-applies the choice
// before first paint on later visits.
export const THEME_KEY = 'theme';

export default function ThemeSwitch() {
  const flip = () => {
    const root = document.documentElement;
    const showing =
      root.dataset.theme ??
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = showing === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage unavailable: the choice lasts for this page only */
    }
  };

  return (
    <button
      type="button"
      onClick={flip}
      aria-label="Switch between light and dark"
      title="Switch between light and dark"
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center border-2 border-ink text-ink hover:bg-ink hover:text-paper"
    >
      {/* A square, half filled. It turns over when the theme changes. */}
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden className="theme-icon">
        <rect x="1" y="1" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" />
        <rect x="8" y="1" width="7" height="14" fill="currentColor" />
      </svg>
    </button>
  );
}
