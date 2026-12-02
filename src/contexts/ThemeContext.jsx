import React, { createContext, useContext, useState, useEffect } from 'react';

// ─── Available Festival/Seasonal Themes ─────────────────────────────────────
export const THEMES = {
  normal: { id: 'normal', label: 'Normal', emoji: '☀️' },
  snow:   { id: 'snow',   label: 'Winter Snow', emoji: '❄️' },
  // Coming soon: uttarayan, holi, diwali ...
};

const ThemeContext = createContext({
  theme: 'normal',
  setTheme: () => {},
  themeConfig: THEMES.normal,
  darkMode: false,
  toggleDarkMode: () => {},
});

export function ThemeProvider({ children }) {
  // ── Seasonal theme (Defaults to Winter Snow) ──────────────────────────────
  const [theme, setThemeState] = useState(() => {
    const saved = localStorage.getItem('a2z-theme');
    if (!saved || saved === 'normal') {
      localStorage.setItem('a2z-theme', 'snow');
      return 'snow';
    }
    return saved;
  });

  const setTheme = (t) => {
    setThemeState(t);
    localStorage.setItem('a2z-theme', t);
  };

  // ── Dark / Light mode (Always starts in Light Mode on startup) ──────────
  const [darkMode, setDarkMode] = useState(false);

  // Apply / remove 'dark' class on <html> whenever darkMode changes
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const themeConfig = THEMES[theme] || THEMES.snow;

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeConfig, darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
