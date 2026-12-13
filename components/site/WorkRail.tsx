'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

// The projects of the work section. From a tablet up this is nothing: they
// follow one another down the page. On a phone they sit side by side and are
// swiped through, one at a time (the layout is CSS, see .work-rail in
// globals.css). This keeps track of which one is in view, so the bars above
// can show it, and moves to a project when its bar is tapped.
export default function WorkRail({ names, children }: { names: string[]; children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const cards = [...el.children] as HTMLElement[];
    let current = 0;
    // Side by side, the rail is only as tall as the project in view, so a
    // short one is not followed by the empty height of a longer neighbour.
    // The height is only changed once a swipe has come to rest: changing it
    // mid-swipe makes the browser snap back to where the swipe began.
    const fit = () => {
      const swiped = getComputedStyle(el).overflowX !== 'visible';
      el.style.height = swiped ? `${cards[current].offsetHeight}px` : '';
    };
    const mark = (index: number) => {
      current = index;
      cards.forEach((card, i) => card.toggleAttribute('data-on', i === index));
      setAt(index);
    };
    // Which project the rail has been swiped to: the one whose left edge is
    // nearest, or the last one once the rail is at its end.
    const where = () => {
      const most = el.scrollWidth - el.clientWidth;
      if (most <= 0) return 0;
      if (el.scrollLeft >= most - 2) return cards.length - 1;
      let nearest = 0;
      let gap = Infinity;
      cards.forEach((card, i) => {
        const away = Math.abs(card.offsetLeft - cards[0].offsetLeft - el.scrollLeft);
        if (away < gap) {
          gap = away;
          nearest = i;
        }
      });
      return nearest;
    };
    // When the layout changes (a phone turned, a window resized) the rail may
    // have gone back to its start without a scroll: look again before fitting.
    const sizes = new ResizeObserver(() => {
      const index = where();
      if (index !== current) mark(index);
      fit();
    });
    cards.forEach((card) => sizes.observe(card));
    let frame = 0;
    let rest = 0;
    const onScroll = () => {
      window.clearTimeout(rest);
      rest = window.setTimeout(fit, 140);
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const index = where();
        if (index !== current) mark(index);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    mark(0);
    fit();
    el.dataset.ready = '';
    return () => {
      el.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      window.clearTimeout(rest);
      sizes.disconnect();
    };
  }, []);

  const go = (index: number) => {
    const el = rail.current;
    if (!el) return;
    const cards = [...el.children] as HTMLElement[];
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({
      left: cards[index].offsetLeft - cards[0].offsetLeft,
      behavior: still ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <div role="group" aria-label="Projects" className="work-index mt-8 md:hidden">
        {names.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            aria-current={i === at ? 'true' : undefined}
            onClick={() => go(i)}
            className="work-seg"
          />
        ))}
        <span aria-hidden className="work-count">
          {at + 1} / {names.length}
        </span>
      </div>
      <div ref={rail} className="work-rail">
        {children}
      </div>
    </>
  );
}
