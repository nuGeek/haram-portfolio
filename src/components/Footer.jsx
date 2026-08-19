import { Link } from 'react-router-dom';
import { footerLinks, profile } from '../utils/data';
import SocialLinks from './SocialLinks';
import ThemePalette from './ThemePalette';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-6 border-t border-navy-lighter/50 pt-6 lg:mt-10">
      <div className="flex flex-col gap-5">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate">
            More pages
          </p>
          <nav aria-label="Secondary pages">
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {footerLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-slate transition-colors hover:text-green">
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={profile.cvUrl} className="text-sm text-slate transition-colors hover:text-green">
                  CV
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SocialLinks />
          <ThemePalette compact />
        </div>

        <p className="text-xs leading-relaxed text-slate">
          Built with React & Tailwind. © {year} {profile.name}. All rights reserved.{' '}
          <a href={`mailto:${profile.email}`} className="hover:text-green">
            {profile.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
