import { useEffect, useState } from 'react';

const KEY = 'nk-theme';

/** Light/dark theme stored on <html data-theme> and remembered in localStorage. */
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.getAttribute('data-theme') || 'light');
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(KEY, theme); } catch { /* storage can be unavailable */ }
  }, [theme]);
  const toggle = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  return { theme, isDark: theme === 'dark', toggle };
}
