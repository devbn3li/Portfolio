'use client';

import { useEffect, useRef, useState } from 'react';
import { Ain } from './Mark';

type Part = { part: string; arabic: string | null; meaning: string };

// Below this width one meaning shows at a time (see .handle-word in globals.css).
const NARROW = '(max-width: 767px)';

// Arabic inside an English line: set a little larger and isolated, so it
// reads at the same size as the Latin around it.
const ARABIC = /([؀-ۿ]+)/;
function WithArabic({ text }: { text: string }) {
  return (
    <>
      {text.split(ARABIC).map((piece, i) =>
        ARABIC.test(piece) ? (
          <bdi key={i} lang="ar" className="text-[1.3em] font-semibold leading-none">
            {piece}
          </bdi>
        ) : (
          piece
        )
      )}
    </>
  );
}

// The handle as one word the width of the column, taken apart: one part at a
// time stands out, the others fade, and that part's meaning shows. While
// "3li" is the part, the 3 becomes the letter ع it stands for.
//
// With a mouse, the part under the pointer is the one. On a touch screen the
// word steps through its parts by itself until the visitor taps one, which
// also stops the stepping. The layout for each case is in globals.css
// (.handle-word): wide screens show all three meanings at once, each hanging
// from a bracket under its own letters; phones show one meaning at a time.
export default function HandleWord({ parts }: { parts: readonly Part[] }) {
  const [active, setActive] = useState<number | null>(null);
  const stepping = useRef(0);

  useEffect(() => {
    const touch = window.matchMedia('(hover: none)').matches;
    // The one-meaning-at-a-time layout always needs a part chosen.
    if (!touch && !window.matchMedia(NARROW).matches) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const first = window.setTimeout(() => setActive(0), 0);
    // Stepping by itself: only where there is no pointer, and with motion.
    if (touch && !still) {
      stepping.current = window.setInterval(() => {
        setActive((now) => ((now ?? -1) + 1) % parts.length);
      }, 2400);
    }
    return () => {
      window.clearTimeout(first);
      window.clearInterval(stepping.current);
    };
  }, [parts.length]);

  const choose = (i: number) => {
    window.clearInterval(stepping.current);
    setActive(i);
  };

  return (
    <dl
      className="handle-word m-0"
      data-active={active === null ? undefined : ''}
      onPointerLeave={(event) => {
        // On a narrow window the last part chosen stays on.
        if (event.pointerType === 'mouse' && !window.matchMedia(NARROW).matches) setActive(null);
      }}
    >
      {parts.map((item, i) => (
        <div key={item.part} className="handle-part" data-on={active === i ? '' : undefined}>
          <dt
            className="handle-letters display"
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse') setActive(i);
            }}
          >
            {/* A button, so the part can be chosen from the keyboard too. */}
            <button
              type="button"
              className="handle-button"
              onClick={() => choose(i)}
              onFocus={() => setActive(i)}
            >
              {item.part.startsWith('3') ? (
                <>
                  {/* The 3, and over it the letter ع that it stands for. */}
                  <span className="handle-three">
                    <span className="handle-digit">3</span>
                    <Ain className="handle-ain" />
                  </span>
                  {item.part.slice(1)}
                </>
              ) : (
                item.part
              )}
            </button>
          </dt>
          <dd className="handle-note m-0">
            {item.arabic && (
              <bdi lang="ar" className="handle-arabic font-semibold leading-none">
                {item.arabic}
              </bdi>
            )}
            <span>
              <WithArabic text={item.meaning} />
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
