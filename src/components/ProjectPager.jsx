import { Link } from 'react-router-dom';
import { getAdjacentProjects, getProjectsByTrack } from '../utils/data';

function projectHref(project, trackPath) {
  if (project?.caseStudyPath) return project.caseStudyPath;
  if (project?.liveUrl && project.liveUrl !== '#') return project.liveUrl;
  return trackPath || '/';
}

export default function ProjectPager({ projectId }) {
  const { current, track } = getAdjacentProjects(projectId);
  if (!track) return null;

  const isUxUi = track.id === 'ux-ui';
  const trackLabel = isUxUi ? 'UX/UI' : 'Web Dev';
  const otherLabel = isUxUi ? 'Web Dev' : 'UX/UI';
  const otherTrackId = isUxUi ? 'web-dev' : 'ux-ui';
  const otherTrackPath = isUxUi ? '/web-dev' : '/ux-ui';

  // Other projects in the same track, excluding this one
  const sameTrackOthers = getProjectsByTrack(track.id).filter((p) => p.id !== projectId);
  // Other projects in the opposite track
  const otherTrackProjects = getProjectsByTrack(otherTrackId);

  return (
    <nav className="mt-10 border-t border-navy-lighter/40 pt-8" aria-label="Project navigation">
      {/* Other projects in same track */}
      <div>
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate">
          Other {trackLabel} projects
        </p>
        {sameTrackOthers.length > 0 ? (
          <ul className="space-y-2">
            {sameTrackOthers.map((p) => (
              <li key={p.id}>
                <Link
                  to={projectHref(p, track.path)}
                  className="group flex items-center gap-2 text-sm text-slate transition-colors hover:text-green"
                >
                  <span aria-hidden className="text-green/50 transition-transform group-hover:translate-x-0.5">→</span>
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm italic text-slate/60">Coming soon</p>
        )}
      </div>

      {/* Other projects in opposite track */}
      <div className="mt-6">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-slate">
          Other {otherLabel} projects
        </p>
        {otherTrackProjects.length > 0 ? (
          <ul className="space-y-2">
            {otherTrackProjects.map((p) => (
              <li key={p.id}>
                <Link
                  to={projectHref(p, otherTrackPath)}
                  className="group flex items-center gap-2 text-sm text-slate transition-colors hover:text-green"
                >
                  <span aria-hidden className="text-green/50 transition-transform group-hover:translate-x-0.5">→</span>
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm italic text-slate/60">Coming soon</p>
        )}
      </div>
    </nav>
  );
}
