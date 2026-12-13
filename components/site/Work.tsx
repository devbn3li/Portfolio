import { PRODUCTS } from './content';
import WorkRail from './WorkRail';

const LINK =
  'text-chalk underline decoration-haze decoration-2 underline-offset-[6px] hover:decoration-pale';

// What he built end to end and what he keeps running, on the deep ground.
// Each one: its name and what he built of it on the left, its parts on the
// right, one per row. An entry is shown as work he did, never as a job (see
// the note at the top of content.ts). On a phone the entries sit side by side
// and are swiped through (WorkRail.tsx).
export default function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="on-deep mt-24 bg-deep text-chalk md:mt-32"
    >
      <div className="wrap py-20 md:py-28">
        <h2 id="work-heading" className="reveal display m-0 text-[clamp(30px,3.6vw,50px)]">
          What I built and what I run.
        </h2>

        <WorkRail names={PRODUCTS.map((product) => product.name)}>
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              aria-labelledby={`${product.id}-heading`}
              className="mt-12 grid gap-x-10 gap-y-8 border-t-2 border-chalk pt-8 md:mt-16 md:grid-cols-12 md:pt-10"
            >
              <div className="md:col-span-5">
                <h3
                  id={`${product.id}-heading`}
                  className="reveal display m-0 text-[clamp(40px,5.4vw,76px)]"
                >
                  {product.name}
                </h3>
                <p className="m-0 mt-4 max-w-[34ch] text-haze">{product.what}</p>
                <p className="m-0 mt-3 max-w-[30ch] text-[20px] font-extrabold leading-[1.25] tracking-[-0.01em]">
                  {product.scope}
                </p>
                {product.url && (
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-5 inline-flex min-h-10 items-center ${LINK}`}
                  >
                    {new URL(product.url).hostname.replace(/^www\./, '')}
                  </a>
                )}
              </div>

              {/* Rules between the rows only, none above the first or below the last. */}
              <dl className="m-0 self-start divide-y divide-chalk/25 md:col-span-7">
                {product.parts.map((part) => (
                  <div
                    key={part.name}
                    className="row grid gap-x-8 gap-y-1 py-4 first:pt-0 last:pb-0 sm:grid-cols-[10rem_1fr]"
                  >
                    <dt className="font-extrabold">{part.name}</dt>
                    <dd className="m-0">
                      {part.detail}
                      {part.url && part.url !== product.url && (
                        <>
                          {' '}
                          <a
                            href={part.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={LINK}
                          >
                            {new URL(part.url).hostname}
                          </a>
                        </>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </WorkRail>
      </div>
    </section>
  );
}
