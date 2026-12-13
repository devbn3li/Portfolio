import Link from 'next/link';

// The letter ع, drawn as one stroke. It is what the 3 in the handle stands
// for, so wherever the 3 is shown large or in the wordmark, this can take its
// place for a moment. `weight` is the thickness of the stroke.
const AIN_PATH =
  'M106 44C88 28 58 38 60 58C62 76 88 76 102 68C68 78 44 96 46 118C48 142 88 146 120 130';

export function Ain({ weight = 19, className }: { weight?: number; className?: string }) {
  const edge = weight / 2 + 2;
  return (
    <svg
      aria-hidden
      viewBox={`${44 - edge} ${30 - edge} ${76 + edge * 2} ${116 + edge * 2}`}
      className={className}
    >
      <path
        d={AIN_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={weight}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// The wordmark: "devbn3li" as real, indexable text. It is set the way the
// handle is built: "dev" stands back, "bn3li" (son of Ali) is the name. The 3
// is the typeface's own, and every few seconds it turns, slowly, into the ع it
// stands for and back again (see .logo-three in globals.css).
export default function Wordmark({ className = '' }: { className?: string }) {
  return (
    <Link
      href="/#top"
      aria-label="Mohamed Ali (devbn3li), home"
      className={`display inline-block whitespace-nowrap leading-none no-underline ${className}`}
    >
      <span className="text-muted [.on-deep_&]:text-haze">dev</span>
      bn
      <span className="logo-three">
        <span className="logo-digit">3</span>
        <Ain weight={27} className="logo-ain" />
      </span>
      li
    </Link>
  );
}
