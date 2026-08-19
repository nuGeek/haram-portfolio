import { Link } from 'react-router-dom';
import { portfolioTracks } from '../utils/data';

export default function TrackSelection() {
  return (
    <div className="grid gap-4 sm:gap-5">
      {portfolioTracks.map((track) => (
        <Link
          key={track.id}
          to={track.path}
          className="group block rounded-xl border border-navy-lighter/60 bg-navy-light/40 p-6 transition-all duration-300 hover:border-green/40 hover:bg-navy-light/70 hover:shadow-elevated sm:p-7"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-green">Portfolio track</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-lightest transition-colors group-hover:text-green sm:text-2xl">
            {track.label}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate sm:text-base">{track.focus}</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-green">
            View projects
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
