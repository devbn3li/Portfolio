'use client';

import { useSyncExternalStore } from 'react';
import { IDENTITY } from './content';

const MINUTE = 60_000;

// The current minute, as an external store: the server snapshot is null, so
// the server HTML and the first client render both show nothing, and the time
// appears right after hydration with no mismatch.
function subscribe(notify: () => void) {
  let timer = 0;
  const arm = () => {
    timer = window.setTimeout(() => {
      notify();
      arm();
    }, MINUTE - (Date.now() % MINUTE) + 50);
  };
  arm();
  // A tab that was asleep is told as soon as it is visible again.
  document.addEventListener('visibilitychange', notify);
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener('visibilitychange', notify);
  };
}
const currentMinute = () => Math.floor(Date.now() / MINUTE);
const noMinute = () => null;

// Minutes between the wall clock in `timeZone` and UTC at that instant. Read
// from Intl each time, never hard-coded: Egypt observes summer time.
function zoneOffset(timeZone: string, at: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
  }).formatToParts(at);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((p) => p.type === type)?.value);
  const wall = Date.UTC(part('year'), part('month') - 1, part('day'), part('hour'), part('minute'));
  return Math.round((wall - at.getTime()) / MINUTE);
}

function gapText(minutesAhead: number) {
  if (minutesAhead === 0) return 'the same time as you';
  const total = Math.abs(minutesAhead);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  const parts: string[] = [];
  if (hours) parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`);
  if (minutes) parts.push(`${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`);
  return `${parts.join(' ')} ${minutesAhead > 0 ? 'ahead of' : 'behind'} you`;
}

/**
 * The time in Cairo right now and how far that is from the visitor's own
 * clock, refreshed on the minute. Empty in the server HTML; the line keeps
 * its height so nothing jumps when the time arrives.
 */
export default function CairoClock() {
  const minute = useSyncExternalStore<number | null>(subscribe, currentMinute, noMinute);
  const at = minute === null ? null : new Date(minute * MINUTE);

  return (
    <span className="block min-h-[1.55em] text-muted">
      {at && (
        <>
          <time dateTime={at.toISOString()}>
            {new Intl.DateTimeFormat(undefined, {
              timeZone: IDENTITY.timeZone,
              hour: '2-digit',
              minute: '2-digit',
            }).format(at)}
          </time>{' '}
          there now, {gapText(zoneOffset(IDENTITY.timeZone, at) + at.getTimezoneOffset())}
        </>
      )}
    </span>
  );
}
