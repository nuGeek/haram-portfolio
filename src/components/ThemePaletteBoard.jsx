import { portfolioThemes } from '../utils/themes';

const swatchLabels = [
  { key: 'background', label: 'Background' },
  { key: 'surface', label: 'Surface' },
  { key: 'text', label: 'Text' },
  { key: 'accent', label: 'Accent' },
];

function ThemePreview({ theme }) {
  const { background, surface, text, accent } = theme.colors;

  return (
    <div
      className="flex h-full min-h-[140px] w-full min-w-[200px] max-w-[280px] flex-col overflow-hidden rounded-xl border border-zinc-200/80 shadow-sm lg:min-h-[160px]"
      style={{ background }}
    >
      <div className="flex flex-1 gap-3 p-4">
        <div className="w-1/3 space-y-2">
          <div className="h-2 w-full rounded-full opacity-90" style={{ background: accent }} />
          <div className="space-y-1.5 opacity-70">
            <div className="h-1 w-3/4 rounded" style={{ background: text }} />
            <div className="h-1 w-1/2 rounded" style={{ background: text }} />
            <div className="h-1 w-2/3 rounded" style={{ background: text }} />
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <div
            className="flex-1 rounded-lg p-2.5"
            style={{ background: surface, border: `1px solid ${accent}33` }}
          >
            <p className="text-[10px] font-semibold leading-tight" style={{ color: text }}>
              Featured
            </p>
            <p className="mt-1 text-[9px] leading-snug opacity-75" style={{ color: text }}>
              Project card preview with accent highlights.
            </p>
            <span
              className="mt-2 inline-block rounded px-1.5 py-0.5 text-[8px] font-medium"
              style={{ background: `${accent}22`, color: accent }}
            >
              View work
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ThemeCard({ theme, index }) {
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md sm:p-10">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="lg:w-[200px] lg:shrink-0">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-zinc-400">
            Theme {index + 1}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900">
            {theme.name}
          </h2>
        </div>

        <div className="flex flex-1 flex-wrap gap-4 sm:gap-5">
          {swatchLabels.map(({ key, label }) => (
            <div key={key} className="flex min-w-[88px] flex-col gap-2">
              <div
                className="h-14 w-full rounded-lg border border-zinc-200/60 shadow-inner sm:h-16 sm:w-20"
                style={{ background: theme.colors[key] }}
              />
              <div>
                <p className="text-xs font-medium text-zinc-500">{label}</p>
                <p className="font-mono text-xs text-zinc-800">{theme.colors[key]}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center lg:shrink-0 lg:justify-end">
          <ThemePreview theme={theme} />
        </div>
      </div>
    </article>
  );
}

export default function ThemePaletteBoard() {
  return (
    <div className="min-h-screen bg-[#f6f7f9] text-zinc-900">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <header className="mb-16 max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
            Design System
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Portfolio color palette
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            Dark and light palettes for a minimal, elegant portfolio. Each includes
            background, surface, text, and accent tokens with a live UI preview.
          </p>
        </header>

        <div className="space-y-8 sm:space-y-10">
          {portfolioThemes.map((theme, index) => (
            <ThemeCard key={theme.id} theme={theme} index={index} />
          ))}
        </div>

        <footer className="mt-16 border-t border-zinc-200 pt-8 text-center text-sm text-zinc-500">
          Haram Shin · Portfolio theme exploration
        </footer>
      </div>
    </div>
  );
}
