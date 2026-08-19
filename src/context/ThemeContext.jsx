import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { applyThemeToDocument } from '../utils/applyTheme';
import { portfolioThemes } from '../utils/themes';

const STORAGE_KEY = 'portfolio-theme-id';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeId, setThemeIdState] = useState(() => {
    if (typeof window === 'undefined') return portfolioThemes[0].id;
    return localStorage.getItem(STORAGE_KEY) ?? portfolioThemes[0].id;
  });

  const theme = useMemo(
    () => portfolioThemes.find((t) => t.id === themeId) ?? portfolioThemes[0],
    [themeId],
  );

  const setThemeId = useCallback((id) => {
    setThemeIdState(id);
    localStorage.setItem(STORAGE_KEY, id);
  }, []);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const value = useMemo(
    () => ({ theme, themeId, setThemeId, themes: portfolioThemes }),
    [theme, themeId, setThemeId],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
