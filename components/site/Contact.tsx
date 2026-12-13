import ContactAsk from './ContactAsk';
import CopyEmail from './CopyEmail';
import Roll from './Roll';
import LiveTime from './LiveTime';
import Wordmark from './Mark';
import { ASK, CONTACT, IDENTITY } from './content';

// The page ends on the deepest layer: contact and the footer share one deep
// ground. There is no form, only ways to reach him, set large: the question of
// what the visitor needs built and a large "Email me." (ContactAsk), the
// address with a copy button, and his three profiles as
// blocks that turn pale under the pointer.
export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="on-deep mt-24 bg-deep text-chalk md:mt-32"
    >
      <div className="wrap pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-haze">
          <p className="m-0 flex items-center gap-[10px]">
            <span aria-hidden className="h-[10px] w-[10px] bg-mid" />
            {IDENTITY.availability}
          </p>
          {/* For the eye only: the About section already says the time in
              Cairo in words a screen reader can use. */}
          <p aria-hidden className="m-0">
            Cairo <LiveTime timeZone={IDENTITY.timeZone} />
          </p>
        </div>

        <ContactAsk ask={ASK} email={CONTACT.email} />

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 md:mt-14">
          <a
            href={`mailto:${CONTACT.email}`}
            className="max-w-full break-words text-[clamp(18px,2.4vw,32px)] font-semibold text-chalk underline decoration-haze decoration-2 underline-offset-[6px] hover:decoration-pale"
          >
            {/* On a narrow screen the address may break before the @, not
                in the middle of a word. */}
            {CONTACT.email.split('@')[0]}
            <wbr />@{CONTACT.email.split('@')[1]}
          </a>
          <CopyEmail className="inline-flex h-12 items-center border-2 border-pale px-6 font-semibold text-pale hover:bg-pale hover:text-coal" />
        </div>

        <ul className="m-0 mt-12 grid list-none border-l border-t border-chalk/25 p-0 md:mt-16 md:grid-cols-3">
          {CONTACT.links.map((link) => (
            <li key={link.label} className="rise border-b border-r border-chalk/25">
              <a
                href={link.href}
                target="_blank"
                // "me": these profiles belong to the person this site is about.
                rel="me noopener noreferrer"
                className="contact-link flex h-full flex-col justify-between gap-8 p-5 text-chalk no-underline md:gap-14 md:p-7"
              >
                <span className="contact-link-where text-[15px]">
                  {link.href.replace(/^https:\/\//, '')}
                </span>
                <span className="display text-[clamp(30px,3.6vw,54px)]">
                  <Roll text={link.label} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="on-deep bg-deep text-chalk">
      <div className="wrap">
        <div className="flex flex-col gap-3 border-t border-chalk/20 py-7 text-[15px] text-haze sm:flex-row sm:items-center sm:justify-between">
          <Wordmark className="text-[20px] text-chalk" />
          <span>© 2026 {IDENTITY.name}</span>
          <span>{IDENTITY.city}</span>
          <a
            href="#top"
            className="inline-flex min-h-10 items-center text-chalk underline decoration-haze decoration-2 underline-offset-[6px] hover:decoration-pale"
          >
            <Roll text="Back to top" />
          </a>
        </div>
      </div>
    </footer>
  );
}
