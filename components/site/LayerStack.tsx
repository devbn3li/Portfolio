'use client';

import { useEffect } from 'react';

// What the skills section does on a phone (the styles are in globals.css, see
// .layer there, and only apply at phone widths).
//
// The layers pile up as the page scrolls: each one stays put once it has been
// read to its end, and the next slides over it. The pinning is CSS (position:
// sticky); it only needs to know how tall each layer is and how tall the
// header above them is, which is measured here.
//
// And the row that lies across the middle of the screen is marked, so it can
// be turned over, dark for light.
//
// Without this the layers simply follow one another.
export default function LayerStack({ target }: { target: string }) {
  useEffect(() => {
    const section = document.getElementById(target);
    if (!section) return;
    const header = document.querySelector<HTMLElement>('header');
    const layers = [...section.querySelectorAll<HTMLElement>('.layer')];
    const rows = [...section.querySelectorAll<HTMLElement>('.layer .row')];

    const measure = () => {
      section.style.setProperty('--head', `${header?.offsetHeight ?? 0}px`);
      layers.forEach((layer) => {
        layer.style.setProperty('--h', `${layer.offsetHeight}px`);
      });
      section.dataset.stack = '';
    };
    const sizes = new ResizeObserver(measure);
    layers.forEach((layer) => sizes.observe(layer));
    measure();

    // The area watched is drawn in by half from the top and from the bottom,
    // which leaves the middle line of the screen alone.
    const middle = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.toggleAttribute('data-lit', entry.isIntersecting);
        });
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    rows.forEach((row) => middle.observe(row));

    return () => {
      sizes.disconnect();
      middle.disconnect();
      rows.forEach((row) => row.removeAttribute('data-lit'));
      delete section.dataset.stack;
    };
  }, [target]);

  return null;
}
