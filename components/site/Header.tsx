import Wordmark from './Mark';
import Roll from './Roll';
import ThemeSwitch from './ThemeSwitch';
import { CONTACT, NAV } from './content';

// Sticky header on paper. "Email me" is the one filled action; on small
// screens it is the only item beside the wordmark.
export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-3 sm:gap-6">
        <Wordmark className="text-[22px] text-ink" />
        <nav aria-label="Main" className="flex items-center gap-2 text-[15px] sm:gap-4 md:gap-7">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden text-ink no-underline decoration-2 underline-offset-[6px] hover:underline md:inline"
            >
              <Roll text={item.label} />
            </a>
          ))}
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex h-10 shrink-0 items-center bg-ink px-4 font-semibold text-paper no-underline hover:bg-muted"
          >
            <Roll text="Email me" />
          </a>
          <ThemeSwitch />
        </nav>
      </div>
    </header>
  );
}
