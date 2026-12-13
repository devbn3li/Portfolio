// A band of very large words between the hero and the skills: the tools he
// names most, sliding sideways as the page scrolls past (the motion is tied to
// the scroll, see .band in globals.css). Every other word is drawn in outline
// only. It repeats what the skills section says in full, so it is hidden from
// screen readers.
const WORDS = [
  'React',
  'Next.js',
  'TypeScript',
  'React Native',
  'Node.js',
  'Express',
  'MongoDB',
  'Stripe',
  'WebSockets',
  'Docker',
  'AWS',
];

export default function Band() {
  return (
    <div aria-hidden className="band">
      <div className="band-track">
        {[...WORDS, ...WORDS, ...WORDS].map((word, i) => (
          <span key={i} className={`band-word ${i % 2 === 1 ? 'band-outline' : ''}`}>
            {word}
            <span className="band-mark" />
          </span>
        ))}
      </div>
    </div>
  );
}
