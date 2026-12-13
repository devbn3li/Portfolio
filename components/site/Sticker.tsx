'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';

// A label the visitor can pick up and move around, like a sticker on a
// laptop. It is decoration: the same words are on the page as ordinary text,
// so it is hidden from screen readers and cannot take keyboard focus.
export default function Sticker({
  children,
  className = '',
  style,
  turn = 0,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  // Degrees it sits at.
  turn?: number;
}) {
  const el = useRef<HTMLDivElement>(null);
  const at = useRef({ x: 0, y: 0 });
  const grab = useRef<{ x: number; y: number } | null>(null);

  const place = (held: boolean) => {
    if (!el.current) return;
    el.current.style.transform = `translate(${at.current.x}px, ${at.current.y}px) rotate(${
      held ? turn * 0.3 : turn
    }deg) scale(${held ? 1.06 : 1})`;
  };

  return (
    <div
      ref={el}
      aria-hidden
      className={`sticker ${className}`}
      style={{ ...style, transform: `rotate(${turn}deg)`, transition: 'box-shadow 0.2s' }}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        grab.current = { x: event.clientX - at.current.x, y: event.clientY - at.current.y };
        event.currentTarget.dataset.held = '';
        place(true);
      }}
      onPointerMove={(event) => {
        if (!grab.current) return;
        at.current = { x: event.clientX - grab.current.x, y: event.clientY - grab.current.y };
        place(true);
      }}
      onPointerUp={(event) => {
        grab.current = null;
        delete event.currentTarget.dataset.held;
        place(false);
      }}
      onPointerCancel={(event) => {
        grab.current = null;
        delete event.currentTarget.dataset.held;
        place(false);
      }}
    >
      {children}
    </div>
  );
}
