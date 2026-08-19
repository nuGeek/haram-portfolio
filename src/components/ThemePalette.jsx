import { useTheme } from '../context/ThemeContext';

function ThemeDots({ size = 'md' }) {
  const { themeId, setThemeId, themes } = useTheme();
  const dotSize = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Choose site color theme">
      {themes.map((t) => {
        const isActive = t.id === themeId;
        return (
          <button
            key={t.id}
            type="button"
            aria-label={`Switch to ${t.name}`}
            aria-pressed={isActive}
            onClick={() => setThemeId(t.id)}
            className={`group relative ${dotSize} rounded-full border-2 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green ${
              isActive ? 'border-green ring-2 ring-green/30' : 'border-navy-lighter/70'
            }`}
            style={{
              background: `linear-gradient(135deg, ${t.colors.background} 45%, ${t.colors.surface} 45% 70%, ${t.colors.accent} 70%)`,
            }}
          >
            <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md border border-navy-lighter/60 bg-navy-light px-2 py-1 text-[10px] font-medium text-slate-lightest opacity-0 shadow-card transition-opacity group-hover:opacity-100">
              {t.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function ThemePalette({ compact = false }) {
  const { themeId, themes } = useTheme();

  if (compact) {
    return <ThemeDots size="sm" />;
  }

  return (
    <div className="rounded-xl border border-navy-lighter/50 bg-navy-light/30 p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate">Color theme</p>
          <p className="mt-1 text-sm text-slate-light">
            {themes.find((t) => t.id === themeId)?.name ?? 'Classic Navy'}
          </p>
        </div>
        <ThemeDots />
      </div>
    </div>
  );
}
