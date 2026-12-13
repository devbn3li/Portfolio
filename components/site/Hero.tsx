import type { CSSProperties } from 'react';
import Image from 'next/image';
// Imported, not addressed by its path: the build then gives the file a hashed
// address, which browsers and the network may keep for good.
import portrait from '@/public/images/me/portrait.webp';
import HeroName from './HeroName';
import LiveTime from './LiveTime';
import Roll from './Roll';
import Sticker from './Sticker';
import Tilt from './Tilt';
import { IDENTITY, PHOTO, type LayerId } from './content';

// Ground and text colour of each layer, for the strips that open each part of
// the skills section.
export const LAYER_TONE: Record<LayerId, { ground: string; text: string }> = {
  interface: { ground: 'bg-pale', text: 'text-coal' },
  api: { ground: 'bg-mid', text: 'text-coal' },
  pipeline: { ground: 'bg-deep', text: 'text-chalk' },
};

// The hero: the name, set to the full width of the column, and the role under
// it; then one pale slab with the sentence, the calls to action and his
// photo, which stands up out of the slab. The slab is laid on load (see
// globals.css). Its colours are fixed, so they do not change with the theme.
// The name rolls when it is pointed at (HeroName), the photo leans toward the
// pointer (Tilt), and the stickers on the photo can be dragged about.
export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading">
      <div className="wrap pb-8 pt-7 md:pb-12 md:pt-10">
        <div className="fit">
          <h1 id="hero-heading" className="m-0">
            <HeroName name={IDENTITY.name} />
            <span className="sr-only">, </span>
            <span className="mt-4 block text-balance text-[clamp(21px,2.3vw,32px)] font-extrabold leading-[1.15] tracking-[-0.02em] md:mt-6">
              {IDENTITY.roleLine}
            </span>
          </h1>
        </div>
      </div>

      <div className="slab bg-pale text-coal" style={{ '--order': 0 } as CSSProperties}>
        <div className="wrap relative grid gap-x-10 gap-y-8 pt-9 md:grid-cols-12 md:items-end md:pt-0">
          <div className="flex flex-col gap-6 md:col-span-7 md:py-14">
            <p className="m-0 max-w-[22ch] text-[clamp(25px,3vw,42px)] font-extrabold leading-[1.12] tracking-[-0.025em]">
              {IDENTITY.sentence}
            </p>
            <p className="m-0 flex items-center gap-[10px] text-[15px]">
              <span aria-hidden className="h-[10px] w-[10px] bg-coal" />
              {IDENTITY.availability}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#skills"
                className="inline-flex h-12 items-center bg-coal px-6 font-semibold text-chalk no-underline hover:bg-deep"
              >
                <Roll text="See my skills" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center border-2 border-coal px-6 font-semibold text-coal no-underline hover:bg-coal hover:text-chalk"
              >
                <Roll text="Get in touch" />
              </a>
            </div>
          </div>
          {/* On a phone the photo comes under the buttons: room is left above
              it for the sticker on its top edge. */}
          <div className="mt-10 md:col-span-5 md:-mt-14">
            <div className="relative max-w-[400px] md:ml-auto">
              {/* data-lens-off: the pointer's lens does not show a negative of the photo. */}
              <Tilt lensOff>
                <Image
                  src={portrait}
                  alt={PHOTO.alt}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 768px) 400px, calc(100vw - 48px)"
                  className="block h-auto w-full"
                />
              </Tilt>
              {/* Stickers on the photo, where the owner put them. The visitor
                  can pick them up and move them. The third says where the
                  photo was taken. */}
              <Sticker turn={-5} className="-right-3 md:-right-6 xl:-right-20" style={{ top: '17%' }}>
                bn 3li = بن علي
              </Sticker>
              <Sticker
                turn={4}
                className="sticker-outline -left-3 md:-left-28"
                style={{ top: '78%' }}
              >
                Cairo <LiveTime timeZone={IDENTITY.timeZone} />
              </Sticker>
              {/* This one is long: on a narrow photo it wraps instead of
                  hanging off the side of the page. */}
              <Sticker
                turn={-2}
                className="-left-2 -top-9"
                style={{ maxWidth: 'calc(100% + 8px)', whiteSpace: 'normal' }}
              >
                {PHOTO.place}
              </Sticker>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
