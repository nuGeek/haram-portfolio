import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navLinks, portfolioTracks, profile } from '../utils/data';
import SocialLinks from './SocialLinks';

export default function Header({ onNavigate }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const closeMenu = () => setOpen(false);

  const handleSectionClick = (hash) => (e) => {
    e.preventDefault();
    closeMenu();
    if (onNavigate && isHome) {
      onNavigate(hash);
      return;
    }
    navigate(`/#${hash}`);
    // Allow home to mount, then scroll
    setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-navy-lighter/50 bg-navy/90 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex w-full max-w-layout items-center justify-between px-6 py-3 sm:px-8">
        <Link to="/" className="text-lg font-bold text-slate-lightest" onClick={closeMenu}>
          <span className="text-green">HS</span>
        </Link>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-slate-lightest transition-colors hover:text-green"
          onClick={() => setOpen((v) => !v)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-navy-lighter/40 bg-navy-light transition-all duration-300 lg:hidden ${
          open ? 'max-h-[32rem] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="mx-auto w-full max-w-layout px-6 py-4 sm:px-8" aria-label="Main navigation">
          <ul className="space-y-1">
            {navLinks.map(({ label, hash }) => (
              <li key={hash}>
                <a
                  href={`/#${hash}`}
                  onClick={handleSectionClick(hash)}
                  className="block min-h-[44px] rounded-lg px-3 py-3 text-sm font-bold uppercase tracking-widest text-slate-light transition-colors hover:text-green"
                >
                  {label}
                </a>
              </li>
            ))}
            {portfolioTracks.map((track) => (
              <li key={track.id}>
                <Link
                  to={track.path}
                  onClick={closeMenu}
                  className="block min-h-[44px] rounded-lg px-3 py-3 text-sm font-bold uppercase tracking-widest text-slate-light transition-colors hover:text-green"
                >
                  {track.shortLabel}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={profile.cvUrl}
                className="block min-h-[44px] rounded-lg px-3 py-3 text-sm font-bold uppercase tracking-widest text-slate-light transition-colors hover:text-green"
                onClick={closeMenu}
              >
                CV
              </a>
            </li>
          </ul>
          <SocialLinks className="mt-4 border-t border-navy-lighter/40 pt-4" />
        </nav>
      </div>
    </header>
  );
}
