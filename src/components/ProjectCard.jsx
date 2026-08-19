import { Link } from 'react-router-dom';
import Card from './Card';

function hasRealUrl(url) {
  return Boolean(url && url !== '#');
}

export default function ProjectCard({ project, layout = 'list' }) {
  const {
    title,
    description,
    tech,
    image,
    liveUrl,
    repoUrl,
    caseStudyPath,
    inProgress,
    concept,
    featured,
    track,
  } = project;

  const live = hasRealUrl(liveUrl);
  const repo = hasRealUrl(repoUrl);
  const hasCaseStudy = Boolean(caseStudyPath);
  const trackLabel =
    track === 'ux-ui' ? 'UX/UI Case Study' : track === 'web-dev' ? 'Web Dev & Design' : null;

  const cardClass =
    'group relative grid gap-4 rounded-xl p-4 transition-all duration-300 hover:bg-navy-light/60 sm:grid-cols-[auto_1fr] sm:gap-6 sm:p-6';

  const body = (
    <>
      <div className="relative z-10 col-span-full sm:col-span-1 sm:col-start-1 sm:row-start-1">
        <div className="overflow-hidden rounded-lg border border-navy-lighter/60 shadow-card">
          <img
            src={image}
            alt=""
            className="aspect-[16/10] w-full max-w-[12rem] object-cover transition-all duration-300 group-hover:opacity-80 sm:max-w-[10rem]"
          />
        </div>
      </div>
      <div className="relative z-10 sm:col-start-2 sm:row-start-1">
        <p className="font-mono text-xs text-slate sm:text-sm">
          {featured ? 'Featured' : 'Project'}
          {trackLabel ? ` · ${trackLabel}` : ''}
          {concept && ' · Concept'}
          {inProgress && !concept && ' · In progress'}
        </p>
        <h3 className="mt-1 text-xl font-semibold text-slate-lightest transition-colors group-hover:text-green sm:text-2xl">
          {title}
        </h3>
        <Card className="mt-3 !bg-navy-light/80 !p-4 sm:!p-5">
          <p className="text-sm leading-relaxed text-slate sm:text-base">{description}</p>
        </Card>
        <ul className="mt-3 flex flex-wrap gap-3 font-mono text-xs text-slate">
          {tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          {hasCaseStudy && (
            <span className="text-green group-hover:underline">Read case study →</span>
          )}
          {live && <span className="text-slate-light group-hover:text-green">↗ Live</span>}
          {repo && !hasCaseStudy && (
            live ? (
              <span className="text-slate-light group-hover:text-green">↗ Code</span>
            ) : (
              <a
                href={repoUrl}
                className="text-slate-light hover:text-green"
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                ↗ Code
              </a>
            )
          )}
        </div>
      </div>
      <span
        aria-hidden
        className="absolute inset-0 -z-0 rounded-xl border border-transparent transition-colors group-hover:border-green/20 group-hover:bg-navy-light/40"
      />
    </>
  );

  if (layout === 'grid') {
    const GridInner = (
      <Card className="group flex h-full flex-col">
        <div className="mb-4 overflow-hidden rounded-lg bg-navy-lighter/30">
          <img
            src={image}
            alt=""
            className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
        <div className="flex flex-1 flex-col">
          <div className="mb-2 flex items-start justify-between gap-2">
            <h3 className="text-lg font-semibold text-slate-lightest">{title}</h3>
            {(inProgress || concept) && (
              <span className="shrink-0 rounded-full bg-green-tint px-2 py-0.5 text-xs font-medium text-green">
                {concept ? 'Concept' : 'In progress'}
              </span>
            )}
          </div>
          {trackLabel && (
            <p className="mb-2 font-mono text-xs uppercase tracking-wider text-slate">{trackLabel}</p>
          )}
          <p className="mb-4 flex-1 text-sm leading-relaxed text-slate">{description}</p>
          <ul className="mb-4 flex flex-wrap gap-2">
            {tech.map((t) => (
              <li key={t} className="font-mono text-xs text-slate">
                {t}
              </li>
            ))}
          </ul>
          <div className="flex gap-4 text-sm">
            {hasCaseStudy && <span className="text-green">Read case study →</span>}
            {live && (
              <a href={liveUrl} className="text-slate-light hover:text-green" target="_blank" rel="noreferrer">
                Live
              </a>
            )}
            {repo && (
              <a href={repoUrl} className="text-slate-light hover:text-green" target="_blank" rel="noreferrer">
                Repo
              </a>
            )}
          </div>
        </div>
      </Card>
    );

    if (hasCaseStudy) {
      return (
        <Link to={caseStudyPath} className="block h-full">
          {GridInner}
        </Link>
      );
    }
    return GridInner;
  }

  if (hasCaseStudy) {
    return (
      <Link to={caseStudyPath} className={cardClass}>
        {body}
      </Link>
    );
  }

  if (live) {
    return (
      <a href={liveUrl} target="_blank" rel="noreferrer" className={cardClass}>
        {body}
      </a>
    );
  }

  return <article className={cardClass}>{body}</article>;
}
