import { useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioTracks, getProjectsByTrack } from '../utils/data';

function hasRealUrl(url) {
  return Boolean(url && url !== '#');
}

function projectHref(project) {
  if (project.caseStudyPath) return project.caseStudyPath;
  if (hasRealUrl(project.liveUrl)) return project.liveUrl;
  return null;
}

function ProjectRow({ project }) {
  const href = projectHref(project);
  const live = hasRealUrl(project.liveUrl);
  const hasCaseStudy = Boolean(project.caseStudyPath);
  const isExternal = href && href.startsWith('http');

  const content = (
    <>
      <div className="min-w-0 flex-1">
        <h4 className="text-base font-semibold text-slate-lightest transition-colors group-hover:text-green">
          {project.title}
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-slate line-clamp-2">{project.description}</p>
        <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-slate/80">
          {project.tech.slice(0, 4).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1 text-sm">
        {hasCaseStudy && <span className="text-green">Case study →</span>}
        {live && !hasCaseStudy && <span className="text-slate-light group-hover:text-green">↗ Live</span>}
        {live && hasCaseStudy && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-slate-light hover:text-green"
          >
            ↗ Live
          </a>
        )}
      </div>
    </>
  );

  const rowClass =
    'group flex items-start gap-4 rounded-lg border border-navy-lighter/40 bg-navy/40 px-4 py-3.5 transition-colors hover:border-green/30 hover:bg-navy-light/50';

  if (!href) {
    return <div className={rowClass}>{content}</div>;
  }

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={rowClass}>
        {content}
      </a>
    );
  }

  return (
    <Link to={href} className={rowClass}>
      {content}
    </Link>
  );
}

function TrackAccordion({ track }) {
  const [open, setOpen] = useState(false);
  const projects = getProjectsByTrack(track.id);
  const panelId = `track-panel-${track.id}`;

  return (
    <div className="overflow-hidden rounded-xl border border-navy-lighter/60 bg-navy-light/40 transition-colors hover:border-green/30">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="group flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7"
      >
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-widest text-green">Portfolio track</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-lightest transition-colors group-hover:text-green sm:text-2xl">
            {track.label}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">{track.focus}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-green">
            {open ? 'Hide projects' : 'Browse projects'}
            <span
              aria-hidden
              className={`inline-block transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            >
              ▾
            </span>
          </span>
        </div>
      </button>

      <div
        id={panelId}
        role="region"
        aria-label={`${track.shortLabel} projects`}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-2 border-t border-navy-lighter/40 px-4 pb-5 pt-3 sm:px-6">
            {projects.length > 0 ? (
              projects.map((project) => <ProjectRow key={project.id} project={project} />)
            ) : (
              <p className="px-1 py-3 text-sm italic text-slate/60">Coming soon</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TrackSelection() {
  return (
    <div className="grid gap-4 sm:gap-5">
      {portfolioTracks.map((track) => (
        <TrackAccordion key={track.id} track={track} />
      ))}
    </div>
  );
}
