import type { CSSProperties } from 'react';

// A line of very large type, one letter at a time, so it can move: on load
// the letters rise into place one after another, and when the line is pointed
// at it rolls, each letter leaving through the top while a copy of it comes
// up from below. Both are CSS (see .hero-letter in globals.css).
//
// The letters are decoration for the eye only: the text itself is one piece
// of hidden text beside them, which is what screen readers and search engines
// read. With reduced motion nothing moves and the line just sits there.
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
          <span key={i} className="hero-letter" style={{ '--i': i } as CSSProperties}>
            {char === ' ' ? ' ' : char}
          </span>
        ))}
      </span>
    </span>
  );
}
