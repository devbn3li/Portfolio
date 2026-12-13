import type { CSSProperties } from 'react';

// A line of very large type, one letter at a time, so it can move: on load
// the letters rise into place one after another, and when the line is pointed
// at it rolls, each letter leaving through the top while a copy of it comes
// up from below. Both are CSS (see .hero-letter in globals.css).
//
// The letters are decoration for the eye only, drawn by CSS from data-c. The
// text itself is in the page once, as the hidden copy beside them: that is
// what screen readers and search engines read. With reduced motion nothing
// moves and the line just sits there.
export default function HeroName({
  name,
  className = 'hero-name hero-letters display relative block',
}: {
  name: string;
  className?: string;
}) {
  return (
    <span className={className}>
      <span className="sr-only">{name}</span>
      <span aria-hidden className="hero-latin">
        {[...name].map((char, i) => (
          <span
            key={i}
            className="hero-letter"
            data-c={char === ' ' ? '\u00a0' : char}
            style={{ '--i': i } as CSSProperties}
          />
        ))}
      </span>
    </span>
  );
}
