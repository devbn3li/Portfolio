'use client';

import { useEffect, useRef, type ReactNode } from 'react';

// Whatever is inside leans a few degrees toward the pointer, as if it were a
// card standing on the page. Only on devices with a real pointer, and not with
// reduced motion.
export default function Tilt({
  children,
  className,
  lensOff = false,
}: {
  children: ReactNode;
  className?: string;
  // Keep the pointer's lens (Lens.tsx) off this element.
  lensOff?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (
      !el ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const now = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      now.x += (goal.x - now.x) * 0.1;
      now.y += (goal.y - now.y) * 0.1;
      el.style.transform = `perspective(900px) rotateY(${now.x * 7}deg) rotateX(${now.y * -5}deg)`;
      const moving = Math.abs(goal.x - now.x) > 0.002 || Math.abs(goal.y - now.y) > 0.002;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      // -1 to 1 across the window, measured from the middle of the element.
      goal.x = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2)));
      goal.y = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2)));
      if (!frame) frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={box}
      className={className}
      style={{ willChange: 'transform' }}
      data-lens-off={lensOff ? '' : undefined}
    >
      {children}
    </div>
  );
}
