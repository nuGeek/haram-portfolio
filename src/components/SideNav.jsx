import { navLinks } from '../utils/data';

export default function SideNav({ activeId, onNavigate }) {
  return (
    <nav aria-label="Section navigation">
      <ul className="mt-10 space-y-4">
        {navLinks.map(({ label, hash }) => {
          const isActive = activeId === hash;
          return (
            <li key={hash}>
              <a
                href={`#${hash}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(hash);
                }}
                className={`group flex items-center gap-4 py-1 text-xs font-bold uppercase tracking-widest transition-colors duration-300 sm:text-sm ${
                  isActive ? 'text-slate-lightest' : 'text-slate hover:text-slate-lightest'
                }`}
              >
                <span
                  className={`nav-line shrink-0 ${isActive ? 'w-[4rem] bg-slate-lightest' : 'w-8 bg-slate group-hover:w-[4rem] group-hover:bg-slate-lightest'}`}
                />
                {label}
              </a>
              {hash === 'work' && (
                <div className="ml-[calc(4rem+1rem)] mt-2 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('work')}
                    className="text-left text-[11px] font-medium text-slate transition-colors hover:text-green"
                  >
                    UX/UI Design Portfolio
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('work')}
                    className="text-left text-[11px] font-medium text-slate transition-colors hover:text-green"
                  >
                    Web Dev Portfolio
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
