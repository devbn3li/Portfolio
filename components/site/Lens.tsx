'use client';

import { useEffect, useRef } from 'react';

// A round lens that follows the pointer and shows whatever is under it in
// negative: white becomes black, black becomes white. It grows over anything
// that can be pressed or picked up. Only where there is a real pointer, and
// not with reduced motion; it never takes clicks.
//
// The circle is drawn at its largest size and scaled DOWN to its resting
// size. The other way round (drawn small, scaled up) the browser stretches
// the small picture of it, and its edge comes out in visible pixels.
const REST = 34 / 110; // the resting size, as a part of the size in globals.css

export default function Lens() {
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lens = el.current;
    if (
      !lens ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const now = { x: 0, y: 0, size: REST };
    const goal = { x: 0, y: 0, size: REST };
    let frame = 0;
    let shown = false;

    const tick = () => {
      now.x += (goal.x - now.x) * 0.2;
      now.y += (goal.y - now.y) * 0.2;
      now.size += (goal.size - now.size) * 0.16;
      lens.style.transform = `translate(${now.x}px, ${now.y}px) translate(-50%, -50%) scale(${now.size})`;
      const moving =
        Math.abs(goal.x - now.x) > 0.1 ||
        Math.abs(goal.y - now.y) > 0.1 ||
        Math.abs(goal.size - now.size) > 0.002;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (event: PointerEvent) => {
      goal.x = event.clientX;
      goal.y = event.clientY;
      if (!shown) {
        shown = true;
        now.x = goal.x;
        now.y = goal.y;
        lens.style.opacity = '1';
      }
      const target = event.target instanceof Element ? event.target : null;
      // Over a photo the lens steps aside: a negative of a face helps no one.
      goal.size = target?.closest('[data-lens-off]')
        ? 0
        : target?.closest('a, button, .sticker')
          ? 1
          : REST;
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      shown = false;
      lens.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={el} aria-hidden className="lens" />;
}
