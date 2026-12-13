import CairoClock from './CairoClock';
import HandleWord from './HandleWord';
import { HANDLE, IDENTITY } from './content';

// On a phone each signature is set larger than the one before it.
const STEP_SIZE = ['text-[18px]', 'text-[21px]', 'text-[26px]', 'text-[36px]'];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="wrap pt-24 md:pt-32">
      <h2 id="about-heading" className="reveal display m-0 text-[clamp(30px,3.6vw,50px)]">
        About
      </h2>

      <div className="mt-8 grid gap-x-10 gap-y-8 md:mt-10 md:grid-cols-12">
        <p className="m-0 max-w-[24ch] text-[clamp(21px,2vw,27px)] font-extrabold leading-[1.25] tracking-[-0.015em] md:col-span-5">
          {IDENTITY.handleLine} I started on the frontend and now build the
          whole product.
        </p>

        <div className="md:col-span-7">
          <p className="m-0 max-w-[62ch]">
            My job titles have said frontend: a 25+ system portal, a super app,
            a company website. The rest comes from the products I build end to
            end, including Cancerify and TrailUp, a trip-booking product of my
            own: the APIs, the payments, the tests, the builds and the
            scheduled jobs.
          </p>

          <dl className="m-0 mt-8 grid max-w-[62ch] gap-y-5 border-t-2 border-ink pt-6 sm:grid-cols-[8.5rem_1fr]">
            <dt className="font-semibold">Now</dt>
            <dd className="m-0">{IDENTITY.now}</dd>
            <dt className="font-semibold">Based in</dt>
            <dd className="m-0">
              {IDENTITY.city}
              <CairoClock />
            </dd>
            <dt className="font-semibold">Works</dt>
            <dd className="m-0">{IDENTITY.remote}</dd>
          </dl>
        </div>
      </div>

      {/* Where the handle comes from: first the three signatures it grew out
          of, then the handle itself, as wide as the column, with each of its
          three parts explained right under its own letters. Under the pointer
          a part stands out and the 3 shows the letter it stands for. */}
      <div className="mt-14 border-t-2 border-ink pt-6 md:mt-20">
        <h3 className="m-0 text-[20px] font-extrabold leading-[1.25] tracking-[-0.01em]">
          Where devbn3li comes from
        </h3>

        {/* The signatures in order. On a phone they run down a line, each one
            set larger than the last; wider, they sit on one row joined by
            rules. */}
        <ol className="relative m-0 mt-7 ml-[5px] flex list-none flex-col gap-5 border-l-2 border-ink/25 p-0 pl-6 md:ml-0 md:mt-6 md:flex-row md:flex-wrap md:items-end md:gap-x-5 md:gap-y-3 md:border-0 md:pl-0">
          {HANDLE.steps.map((step, i) => {
            const last = i === HANDLE.steps.length - 1;
            return (
              <li key={step.name} className="relative md:flex md:items-end md:gap-5">
                <span
                  aria-hidden
                  className={`absolute -left-[31px] top-[4px] h-3 w-3 md:hidden ${last ? 'bg-ink' : 'bg-muted'}`}
                />
                {i > 0 && (
                  <span aria-hidden className="mb-[0.7em] hidden h-[2px] w-14 bg-ink/30 md:block" />
                )}
                <span>
                  <span className="block text-[13px] text-muted">{step.when}</span>
                  <span
                    className={`block font-extrabold leading-[1.15] tracking-[-0.02em] md:text-[clamp(18px,1.9vw,26px)] ${
                      STEP_SIZE[Math.min(i, STEP_SIZE.length - 1)]
                    } ${last ? '' : 'text-muted'}`}
                  >
                    {step.name}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="fit mt-10 md:mt-12">
          <HandleWord parts={HANDLE.parts} />
        </div>

        <p className="m-0 mt-10 max-w-[62ch] text-muted">{HANDLE.story}</p>
      </div>
    </section>
  );
}
