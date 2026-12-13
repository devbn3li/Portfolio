import { ROLES } from './content';

// Roles, newest first. Everything is printed: nothing to open or expand.
export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="wrap pt-24 md:pt-32"
    >
      <h2 id="experience-heading" className="reveal display m-0 text-[clamp(30px,3.6vw,50px)]">
        Experience
      </h2>

      <ol className="m-0 mt-8 list-none border-b-2 border-ink p-0 md:mt-10">
        {ROLES.map((role) => (
          <li
            key={role.id}
            className="rise grid gap-x-10 gap-y-4 border-t-2 border-ink py-8 md:grid-cols-12 md:py-10"
          >
            <div className="md:col-span-4">
              <p className="m-0 text-[15px] text-muted">
                {role.period}
                {role.current && (
                  <span className="ml-3 inline-flex items-center gap-2 text-ink">
                    <span aria-hidden className="h-[10px] w-[10px] bg-mid" />
                    Current
                  </span>
                )}
              </p>
              <p className="m-0 mt-2 text-[20px] font-extrabold leading-[1.25] tracking-[-0.01em]">
                <a
                  href={role.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink no-underline decoration-2 underline-offset-4 hover:underline"
                >
                  {role.company}
                </a>
              </p>
              <p className="m-0">{role.title}</p>
              <p className="m-0 text-[15px] text-muted">{role.location}</p>
            </div>

            <div className="md:col-span-8">
              <h3 className="m-0 max-w-[40ch] text-[clamp(21px,2vw,27px)] font-extrabold leading-[1.2] tracking-[-0.015em]">
                {role.headline}
              </h3>
              {role.result && (
                <p className="m-0 mt-5">
                  <span className="block text-[15px] text-muted">{role.result.label}</span>
                  <span className="display mt-1 block text-[clamp(26px,3.2vw,44px)]">
                    <span className="sr-only">From </span>
                    <span className="was text-muted">{role.result.before}</span>
                    <span className="sr-only"> to </span>
                    <span className="ml-[0.4em]">{role.result.after}</span>
                  </span>
                </p>
              )}
              <dl className="m-0 mt-5 grid gap-y-3 sm:grid-cols-[8.5rem_1fr]">
                {role.rows.map((row) => (
                  <div key={row.verb} className="contents">
                    <dt className="font-semibold">{row.verb}</dt>
                    <dd className="m-0 max-w-[68ch] pb-1 sm:pb-0">{row.line}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
