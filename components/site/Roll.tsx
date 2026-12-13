import type { CSSProperties } from 'react';

// Text whose letters roll when the link or button around it is pointed at:
// each letter slides up out of its place and a copy of it slides in from
// below, one letter after another (see .roll in globals.css). The letters are
// drawn by CSS from data-c; the words themselves are in the page once, as the
// hidden copy, which is what screen readers and search engines read.
export default function Roll({ text }: { text: string }) {
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {[...text].map((char, i) => (
          <span
            key={i}
            className="roll-c"
            data-c={char === ' ' ? '\u00a0' : char}
            style={{ '--i': i } as CSSProperties}
          />
        ))}
      </span>
    </span>
  );
}
