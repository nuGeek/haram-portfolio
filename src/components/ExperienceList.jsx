import { experiences } from '../utils/data';

export default function ExperienceList() {
  return (
    <ol className="space-y-8">
      {experiences.map(({ id, period, title, company, companyUrl, bullets, description, tech }) => (
        <li key={id}>
          <a
            href={companyUrl}
            className="group relative grid gap-4 rounded-xl border border-transparent p-4 transition-all duration-300 hover:border-green/20 hover:bg-navy-light/50 sm:grid-cols-[8rem_1fr] sm:gap-8 sm:p-6"
          >
            <p className="font-mono text-xs text-slate sm:text-sm">{period}</p>
            <div>
              <h3 className="text-lg font-semibold text-slate-lightest transition-colors group-hover:text-green">
                {title}
                <span className="inline text-slate-light"> · {company}</span>
              </h3>
              {bullets?.length ? (
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate sm:text-base">
                  {bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-green" aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                description && (
                  <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">{description}</p>
                )
              )}
              <ul className="mt-4 flex flex-wrap gap-2">
                {tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-md bg-green-tint px-2 py-1 font-mono text-xs text-green"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </a>
        </li>
      ))}
    </ol>
  );
}
