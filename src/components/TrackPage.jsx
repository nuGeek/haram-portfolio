import { Link } from 'react-router-dom';
import { getProjectsByTrack, portfolioTracks } from '../utils/data';
import ProjectCard from './ProjectCard';

export default function TrackPage({ trackId }) {
  const track = portfolioTracks.find((t) => t.id === trackId) ?? portfolioTracks[0];
  const projects = getProjectsByTrack(track.id);
  const other = portfolioTracks.find((t) => t.id !== track.id);

  return (
    <div className="animate-fade-in py-10 sm:py-14">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-slate transition-colors hover:text-green"
      >
        <span aria-hidden>←</span> Back to Home
      </Link>

      <header className="mt-8 max-w-2xl">
        <p className="font-mono text-sm text-green">Portfolio track</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-lightest sm:text-4xl">
          {track.pageTitle}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate sm:text-lg">{track.pageIntro}</p>
      </header>

      <div className="mt-12 space-y-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} layout="list" />
        ))}
      </div>

      {other && (
        <p className="mt-14 border-t border-navy-lighter/40 pt-8 text-sm text-slate">
          Looking for {other.shortLabel.toLowerCase()} work instead?{' '}
          <Link to={other.path} className="font-medium text-green hover:underline">
            Go to {other.label}
          </Link>
        </p>
      )}
    </div>
  );
}
