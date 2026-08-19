function hexToRgb(hex) {
  const normalized = hex.replace('#', '');
  const full =
    normalized.length === 3
      ? normalized
          .split('')
          .map((c) => c + c)
          .join('')
      : normalized;
  const int = Number.parseInt(full, 16);
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255,
  };
}

function mixHex(a, b, weight) {
  const ar = hexToRgb(a);
  const br = hexToRgb(b);
  const w = weight;
  const r = Math.round(ar.r * (1 - w) + br.r * w);
  const g = Math.round(ar.g * (1 - w) + br.g * w);
  const bVal = Math.round(ar.b * (1 - w) + br.b * w);
  return `#${[r, g, bVal].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
}

function toRgbChannels(hex) {
  const { r, g, b } = hexToRgb(hex);
  return `${r} ${g} ${b}`;
}

function isLightHex(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (r * 299 + g * 587 + b * 114) / 1000 > 160;
}

export function themeToCssVars(theme) {
  const { background, surface, text, accent } = theme.colors;
  const light = isLightHex(background);
  const surfaceAlt = mixHex(surface, text, light ? 0.18 : 0.35);
  const { r, g, b } = hexToRgb(accent);

  return {
    '--color-bg': background,
    '--color-bg-rgb': toRgbChannels(background),
    '--color-surface': surface,
    '--color-surface-rgb': toRgbChannels(surface),
    '--color-surface-alt': surfaceAlt,
    '--color-text': text,
    '--color-text-muted': mixHex(text, background, light ? 0.38 : 0.45),
    '--color-text-light': mixHex(text, background, light ? 0.22 : 0.25),
    '--color-text-lightest': text,
    '--color-accent': accent,
    '--color-accent-rgb': toRgbChannels(accent),
    '--color-surface-alt-rgb': toRgbChannels(surfaceAlt),
    '--color-accent-tint': `rgba(${r}, ${g}, ${b}, ${light ? 0.14 : 0.1})`,
    '--color-accent-spotlight': `rgba(${r}, ${g}, ${b}, ${light ? 0.12 : 0.06})`,
    '--color-shadow': light ? 'rgba(42, 35, 64, 0.12)' : 'rgba(2, 12, 27, 0.7)',
    '--color-shadow-elevated': light ? 'rgba(42, 35, 64, 0.18)' : 'rgba(2, 12, 27, 0.8)',
  };
}

export function applyThemeToDocument(theme) {
  const root = document.documentElement;
  const vars = themeToCssVars(theme);
  Object.entries(vars).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  root.dataset.theme = theme.id;
}
