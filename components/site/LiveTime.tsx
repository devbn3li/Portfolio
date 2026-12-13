'use client';

import { useEffect, useRef } from 'react';

// The time in Cairo, to the second. It writes straight into the element once
// a second; until the script runs the place holds dashes, so the server and
// the browser print the same thing.
export default function LiveTime({ timeZone }: { timeZone: string }) {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const tick = () => {
      if (el.current) el.current.textContent = format.format(new Date());
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [timeZone]);

  return (
    <span ref={el} aria-hidden style={{ fontVariantNumeric: 'tabular-nums' }}>
      --:--:--
    </span>
  );
}
