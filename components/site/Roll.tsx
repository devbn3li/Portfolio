import type { CSSProperties } from 'react';

// Text whose letters roll when the link or button around it is pointed at:
// each letter slides up out of its place and a copy of it slides in from
// below, one letter after another (see .roll in globals.css). The words
// themselves are read from a hidden copy, so screen readers get them whole.
export default function Roll({ text }: { text: string }) {
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {[...text].map((char, i) => (
          <span key={i} className="roll-c" style={{ '--i': i } as CSSProperties}>
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );
}
