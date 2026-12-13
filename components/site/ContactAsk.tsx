'use client';

import { useEffect, useRef, useState } from 'react';
import HeroName from './HeroName';

type Ask = {
  lead: string;
  options: readonly { text: string; subject: string }[];
  team: string;
  cta: string;
};

// The question that opens the contact section. It asks what the visitor needs
// built, and the end of the question keeps changing: one answer is typed out,
// waits, is rubbed out, and the next is typed. The typing pauses while the
// pointer rests on it. "Email me." underneath opens an email whose subject is
// the answer showing at that moment.
//
// The whole question is in the page once, as plain hidden text: that is what
// screen readers and search engines read. What the eye sees is drawn by CSS
// from data-text (see .ask-text in globals.css). The typing rests while the
// section is off screen or the tab is hidden. With reduced motion nothing is
// typed: the first answer simply stands there.
export default function ContactAsk({ ask, email }: { ask: Ask; email: string }) {
  const [index, setIndex] = useState(0);
  const line = useRef<HTMLSpanElement>(null);
  const paused = useRef(false);

  useEffect(() => {
    const el = line.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let which = 0;
    let shown = ask.options[0].text.length;
    let typing = false;
    let timer = 0;
    let seen = false;

    const watcher = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
    });
    watcher.observe(el);

    const step = () => {
      if (paused.current || !seen || document.hidden) {
        timer = window.setTimeout(step, 200);
        return;
      }
      const full = ask.options[which].text;
      if (typing) {
        shown += 1;
        el.dataset.text = full.slice(0, shown);
        if (shown >= full.length) {
          typing = false;
          timer = window.setTimeout(step, 2200);
          return;
        }
        timer = window.setTimeout(step, 46);
        return;
      }
      shown -= 1;
      el.dataset.text = full.slice(0, Math.max(0, shown));
      if (shown <= 0) {
        which = (which + 1) % ask.options.length;
        setIndex(which);
        typing = true;
        timer = window.setTimeout(step, 280);
        return;
      }
      timer = window.setTimeout(step, 22);
    };

    timer = window.setTimeout(step, 2200);
    return () => {
      window.clearTimeout(timer);
      watcher.disconnect();
    };
  }, [ask.options]);

  const all = ask.options.map((option) => option.text.replace(/\?$/, ''));

  return (
    <>
      <h2 id="contact-heading" className="m-0 mt-10 md:mt-14">
        <span className="sr-only">
          {ask.lead} {all.slice(0, -1).join(', ')} or {all[all.length - 1]}?
        </span>
        <span
          aria-hidden
          className="ask-text block text-[clamp(20px,2.2vw,30px)] font-extrabold leading-[1.2] tracking-[-0.015em] text-haze"
          data-text={ask.lead}
        />
        <span
          aria-hidden
          className="ask-line display mt-2 block"
          onPointerEnter={() => {
            paused.current = true;
          }}
          onPointerLeave={() => {
            paused.current = false;
          }}
        >
          {/* Every ending, unseen, to hold the room the longest one needs. */}
          {ask.options.map((option) => (
            <span key={option.text} className="ask-size ask-text" data-text={option.text} />
          ))}
          <span>
            <span ref={line} className="ask-text" data-text={ask.options[0].text} />
            <span className="ask-caret" />
          </span>
        </span>
      </h2>

      <p className="m-0 mt-5 text-[clamp(18px,1.7vw,23px)] text-haze md:mt-7">{ask.team}</p>

      <a
        href={`mailto:${email}?subject=${encodeURIComponent(ask.options[index].subject)}`}
        className="contact-cta mt-8 inline-block text-chalk no-underline md:mt-10"
      >
        <HeroName
          name={ask.cta}
          className="hero-name hero-letters cta-letters display relative block"
        />
        <span aria-hidden className="contact-bar" />
      </a>
    </>
  );
}
